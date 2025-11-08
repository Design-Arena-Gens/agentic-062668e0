import { IntelligenceSignal } from "@/lib/types";

const badgeColors: Record<IntelligenceSignal["classification"], string> = {
  opportunity: "rgba(15, 157, 88, 0.15)",
  risk: "rgba(255, 122, 0, 0.18)",
  watch: "rgba(0, 85, 255, 0.18)"
};

export function SignalList({ signals }: { signals: IntelligenceSignal[] }) {
  return (
    <div className="surface" style={{ padding: "1.5rem", display: "grid", gap: "1.2rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2 className="section-title" style={{ margin: 0 }}>
          Listening Signals
        </h2>
        <button className="action-button secondary">Tune Streams</button>
      </div>
      <div className="timeline">
        {signals.map((signal) => (
          <div className="timeline-item" key={signal.id}>
            <div className="timeline-marker" />
            <div className="timeline-content">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong>{signal.trend}</strong>
                <span
                  className="pill"
                  style={{
                    background: badgeColors[signal.classification],
                    color: "rgba(15,23,42,0.7)",
                    fontWeight: 600
                  }}
                >
                  {signal.classification.toUpperCase()}
                </span>
              </div>
              <div className="muted" style={{ fontSize: "0.8rem" }}>
                Source: {signal.channel}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontWeight: 600 }}>Confidence {Math.round(signal.signalStrength * 100)}%</div>
                <div style={{ fontSize: "0.85rem" }}>{signal.recommendation}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
