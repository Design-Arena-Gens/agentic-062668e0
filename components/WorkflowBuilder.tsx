import { generateAIWorkflow } from "@/lib/ai";
import { campaigns as seedCampaigns } from "@/lib/data";
import { Campaign, ContentIdea, ScheduledPost, Task } from "@/lib/types";
import { format } from "date-fns";
import { useMemo, useState } from "react";

interface WorkflowBuilderProps {
  onWorkflowGenerated: (payload: {
    tasks: Task[];
    schedule: ScheduledPost[];
    ideas: ContentIdea[];
    campaign: Campaign;
  }) => void;
}

export function WorkflowBuilder({ onWorkflowGenerated }: WorkflowBuilderProps) {
  const [campaignId, setCampaignId] = useState(seedCampaigns[0]?.id ?? "");
  const [startOffset, setStartOffset] = useState(0);

  const selectedCampaign = useMemo(
    () => seedCampaigns.find((campaign) => campaign.id === campaignId),
    [campaignId]
  );

  return (
    <div
      className="surface"
      style={{
        padding: "1.5rem",
        display: "grid",
        gap: "1.1rem"
      }}
    >
      <div>
        <h2 className="section-title" style={{ margin: 0 }}>
          AI Workflow Architect
        </h2>
        <p className="muted" style={{ margin: 0 }}>
          Spin up end-to-end tasking, asset schedule, and content sparks in one click.
        </p>
      </div>

      <div className="grid grid-2">
        <div style={{ display: "grid", gap: "0.5rem" }}>
          <label style={{ fontWeight: 600 }}>Campaign</label>
          <select
            className="select"
            value={campaignId}
            onChange={(event) => setCampaignId(event.target.value)}
          >
            {seedCampaigns.map((campaign) => (
              <option key={campaign.id} value={campaign.id}>
                {campaign.name} · {campaign.platforms.join("/")}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: "grid", gap: "0.5rem" }}>
          <label style={{ fontWeight: 600 }}>Start in (days)</label>
          <input
            className="input"
            type="number"
            min={0}
            value={startOffset}
            onChange={(event) => setStartOffset(Number(event.target.value))}
          />
        </div>
      </div>

      {selectedCampaign && (
        <div
          style={{
            background: "rgba(0, 85, 255, 0.08)",
            padding: "0.8rem 1rem",
            borderRadius: "14px",
            display: "flex",
            flexDirection: "column",
            gap: "0.3rem",
            fontSize: "0.9rem"
          }}
        >
          <span>
            Objective: <strong>{selectedCampaign.objective.replace("_", " ")}</strong>
          </span>
          <span>Platforms: {selectedCampaign.platforms.join(" · ")}</span>
          <span>
            Start date suggestion:{" "}
            {format(new Date(selectedCampaign.startDate ?? new Date()), "d MMM yyyy")}
          </span>
        </div>
      )}

      <button
        className="action-button"
        style={{ justifySelf: "flex-start" }}
        onClick={() => {
          if (!selectedCampaign) {
            return;
          }
          const startDate = new Date();
          startDate.setDate(startDate.getDate() + startOffset);
          const result = generateAIWorkflow(selectedCampaign, startDate);
          onWorkflowGenerated({
            ...result,
            campaign: selectedCampaign
          });
        }}
      >
        Generate Workflow
      </button>
    </div>
  );
}
