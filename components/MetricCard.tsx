interface MetricCardProps {
  title: string;
  value: string;
  delta?: string;
  sublabel?: string;
  tone?: "primary" | "success" | "warning";
}

export function MetricCard({ title, value, delta, sublabel, tone = "primary" }: MetricCardProps) {
  const palette: Record<typeof tone, { color: string; background: string }> = {
    primary: { color: "var(--primary)", background: "rgba(0, 85, 255, 0.1)" },
    success: { color: "var(--green)", background: "rgba(15, 157, 88, 0.12)" },
    warning: { color: "var(--accent)", background: "rgba(255, 122, 0, 0.12)" }
  };

  return (
    <div className="surface" style={{ padding: "1.25rem", display: "grid", gap: "0.5rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span className="muted" style={{ fontWeight: 600, letterSpacing: 0.4 }}>
          {title}
        </span>
        {delta && (
          <span
            style={{
              fontSize: "0.75rem",
              fontWeight: 600,
              background: palette[tone].background,
              color: palette[tone].color,
              padding: "0.25rem 0.55rem",
              borderRadius: "999px"
            }}
          >
            {delta}
          </span>
        )}
      </div>
      <div style={{ fontSize: "2rem", fontWeight: 700 }}>{value}</div>
      {sublabel && (
        <div className="muted" style={{ fontSize: "0.85rem" }}>
          {sublabel}
        </div>
      )}
    </div>
  );
}
