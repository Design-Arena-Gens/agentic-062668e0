import Link from "next/link";

const navItems = [
  { label: "Command Center", href: "#command" },
  { label: "AI Workflow", href: "#workflow" },
  { label: "Operations", href: "#operations" },
  { label: "Automation", href: "#automation" },
  { label: "Intelligence", href: "#intelligence" },
  { label: "Content Lab", href: "#content" },
  { label: "Insights", href: "#insights" }
];

export function Sidebar() {
  return (
    <aside className="surface" style={{ padding: "1.75rem", display: "grid", gap: "2rem" }}>
      <div style={{ display: "grid", gap: "0.75rem" }}>
        <div className="badge">Bharat Life Care · AI managed</div>
        <h1 style={{ fontSize: "1.8rem", margin: 0, fontWeight: 700 }}>Social Command Hub</h1>
        <p className="muted" style={{ margin: 0 }}>
          End-to-end orchestration across awareness, compliance, and caregiver delight.
        </p>
      </div>

      <div style={{ display: "grid", gap: "1rem" }}>
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            style={{
              padding: "0.75rem 1rem",
              borderRadius: "12px",
              border: "1px solid transparent",
              background: "rgba(15, 23, 42, 0.02)",
              fontWeight: 600,
              color: "var(--text)",
              transition: "background 0.2s ease"
            }}
          >
            {item.label}
          </Link>
        ))}
      </div>

      <div
        style={{
          background: "linear-gradient(135deg, rgba(0, 85, 255, 0.85), rgba(123, 97, 255, 0.9))",
          borderRadius: "18px",
          padding: "1.4rem",
          color: "white",
          display: "grid",
          gap: "0.6rem"
        }}
      >
        <div style={{ fontWeight: 700 }}>AI Reliability Score</div>
        <div style={{ fontSize: "2.2rem", fontWeight: 700 }}>94%</div>
        <p style={{ margin: 0, lineHeight: 1.5, opacity: 0.9 }}>
          High compliance confidence across medical approvals and brand guardrails.
        </p>
        <button
          className="action-button secondary"
          style={{ justifySelf: "flex-start", background: "rgba(255,255,255,0.2)", color: "white" }}
        >
          View Safeguards
        </button>
      </div>
    </aside>
  );
}
