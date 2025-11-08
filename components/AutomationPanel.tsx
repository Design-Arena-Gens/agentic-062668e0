import { Automation } from "@/lib/types";

export function AutomationPanel({ automations }: { automations: Automation[] }) {
  return (
    <div className="surface" style={{ padding: "1.5rem", display: "grid", gap: "1.25rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2 className="section-title" style={{ margin: 0 }}>
          Automation Mesh
        </h2>
        <button className="action-button secondary">Create Automation</button>
      </div>
      <div className="grid grid-2">
        {automations.map((automation) => (
          <div
            key={automation.id}
            style={{
              borderRadius: "16px",
              border: "1px solid rgba(15, 23, 42, 0.08)",
              padding: "1.1rem",
              display: "grid",
              gap: "0.65rem",
              background: "rgba(255,255,255,0.95)"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong>{automation.name}</strong>
              <span
                className="pill"
                style={{
                  background: automation.enabled ? "rgba(15, 157, 88, 0.14)" : "rgba(15, 23, 42, 0.08)",
                  color: automation.enabled ? "var(--green)" : "var(--muted)",
                  fontWeight: 600
                }}
              >
                {automation.enabled ? "Live" : "Draft"}
              </span>
            </div>
            <p className="muted" style={{ margin: 0, lineHeight: 1.5 }}>
              {automation.description}
            </p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="muted" style={{ fontSize: "0.85rem" }}>
                Trigger: {automation.trigger}
              </span>
              <span style={{ fontWeight: 700 }}>{Math.round(automation.confidence * 100)}% confidence</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
