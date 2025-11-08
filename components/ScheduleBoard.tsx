import { ScheduledPost } from "@/lib/types";
import { format } from "date-fns";

const assetColor: Record<ScheduledPost["assetType"], string> = {
  static: "rgba(123, 97, 255, 0.1)",
  reel: "rgba(0, 85, 255, 0.12)",
  carousel: "rgba(15, 157, 88, 0.12)",
  story: "rgba(255, 122, 0, 0.12)",
  blog: "rgba(0, 0, 0, 0.08)",
  video: "rgba(123, 97, 255, 0.16)"
};

export function ScheduleBoard({ posts }: { posts: ScheduledPost[] }) {
  return (
    <div className="surface" style={{ padding: "1.5rem", display: "grid", gap: "1rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2 className="section-title" style={{ margin: 0 }}>
          Omni-channel Runway
        </h2>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button className="action-button secondary">Import CSV</button>
          <button className="action-button">Launch Auto-Schedule</button>
        </div>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Platform</th>
            <th>Scheduled</th>
            <th>Asset</th>
            <th>Message</th>
            <th>AI Angle</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id}>
              <td style={{ fontWeight: 600 }}>{post.platform}</td>
              <td>{format(new Date(post.scheduledFor), "EEE, d MMM")}</td>
              <td>
                <span
                  className="pill"
                  style={{
                    background: assetColor[post.assetType],
                    color: "rgba(15,23,42,0.65)",
                    textTransform: "capitalize"
                  }}
                >
                  {post.assetType}
                </span>
              </td>
              <td style={{ maxWidth: "320px" }}>{post.primaryMessage}</td>
              <td>{post.aiAngle}</td>
              <td>
                <span className="status-chip" data-status={post.status === "queued" ? "planning" : post.status}>
                  ● {post.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
