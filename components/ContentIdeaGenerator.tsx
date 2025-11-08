import { ContentIdea } from "@/lib/types";

interface ContentIdeaGeneratorProps {
  ideas: ContentIdea[];
  onRequestNewIdea: () => void;
}

const stageCopy: Record<ContentIdea["stage"], string> = {
  intelligence: "Listening",
  strategy: "Blueprint",
  production: "Creation",
  approvals: "Compliance",
  distribution: "Distribution",
  monitoring: "Monitoring"
};

export function ContentIdeaGenerator({ ideas, onRequestNewIdea }: ContentIdeaGeneratorProps) {
  return (
    <div className="surface" style={{ padding: "1.5rem", display: "grid", gap: "1.25rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2 className="section-title" style={{ margin: 0 }}>
          Content Lab
        </h2>
        <button className="action-button" onClick={onRequestNewIdea}>
          Generate Idea
        </button>
      </div>
      <div className="grid grid-3">
        {ideas.map((idea) => (
          <div
            key={idea.id}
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
              <strong>{idea.theme}</strong>
              <span className="pill">{stageCopy[idea.stage]}</span>
            </div>
            <div style={{ fontWeight: 600 }}>{idea.hook}</div>
            <div>
              <div className="muted" style={{ fontSize: "0.75rem", marginBottom: "0.4rem" }}>
                Formats
              </div>
              <div className="chip-group">
                {idea.formats.map((format) => (
                  <span className="chip" key={format}>
                    {format}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="muted" style={{ fontSize: "0.75rem", marginBottom: "0.4rem" }}>
                AI Outline
              </div>
              <ul style={{ margin: 0, paddingLeft: "1.1rem" }}>
                {idea.aiOutline.map((line, index) => (
                  <li key={`${idea.id}-${index}`} style={{ fontSize: "0.85rem", lineHeight: 1.4 }}>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div
              style={{
                background: "rgba(0, 85, 255, 0.08)",
                borderRadius: "12px",
                padding: "0.6rem 0.8rem",
                fontWeight: 600,
                fontSize: "0.85rem"
              }}
            >
              CTA: {idea.cta}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
