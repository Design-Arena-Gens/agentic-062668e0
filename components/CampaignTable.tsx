import { Campaign } from "@/lib/types";
import { format } from "date-fns";

function formatObjective(objective: Campaign["objective"]): string {
  return objective
    .split("_")
    .map((chunk) => chunk[0].toUpperCase() + chunk.slice(1))
    .join(" ");
}

export function CampaignTable({ campaigns }: { campaigns: Campaign[] }) {
  return (
    <div className="surface" style={{ padding: "1.5rem", display: "grid", gap: "1rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2 className="section-title" style={{ margin: 0 }}>
          Active Campaigns
        </h2>
        <button className="action-button secondary">Export Plan</button>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Campaign</th>
            <th>Objective</th>
            <th>Window</th>
            <th>Platforms</th>
            <th>Status</th>
            <th>Health</th>
          </tr>
        </thead>
        <tbody>
          {campaigns.map((campaign) => (
            <tr key={campaign.id}>
              <td style={{ fontWeight: 600, display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                <span>{campaign.name}</span>
                <span className="muted" style={{ fontSize: "0.8rem" }}>
                  {campaign.targetAudience}
                </span>
              </td>
              <td>{formatObjective(campaign.objective)}</td>
              <td>
                {format(campaign.startDate ? new Date(campaign.startDate) : new Date(), "d MMM")} -{" "}
                {format(campaign.endDate ? new Date(campaign.endDate) : new Date(), "d MMM")}
              </td>
              <td>
                <div className="chip-group">
                  {campaign.platforms.map((platform) => (
                    <span className="chip" key={platform}>
                      {platform}
                    </span>
                  ))}
                </div>
              </td>
              <td>
                <span className="status-chip" data-status={campaign.status}>
                  ● {campaign.status}
                </span>
              </td>
              <td>
                <strong>{campaign.healthScore}%</strong>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
