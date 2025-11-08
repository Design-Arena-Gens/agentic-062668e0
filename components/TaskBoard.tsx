import { Task } from "@/lib/types";
import { format } from "date-fns";

const stageOrder: Record<Task["stage"], number> = {
  intelligence: 0,
  strategy: 1,
  production: 2,
  approvals: 3,
  distribution: 4,
  monitoring: 5
};

const statusPalette: Record<Task["status"], { label: string; color: string }> = {
  queued: { label: "Queued", color: "rgba(123, 97, 255, 0.18)" },
  in_progress: { label: "In Progress", color: "rgba(0, 85, 255, 0.18)" },
  blocked: { label: "Blocked", color: "rgba(255, 122, 0, 0.18)" },
  completed: { label: "Completed", color: "rgba(15, 157, 88, 0.18)" }
};

export function TaskBoard({ tasks }: { tasks: Task[] }) {
  const grouped = tasks.reduce<Record<Task["stage"], Task[]>>((acc, task) => {
    acc[task.stage] = acc[task.stage] ? [...acc[task.stage], task] : [task];
    return acc;
  }, {} as Record<Task["stage"], Task[]>);

  const orderedStages = Object.keys(grouped).sort(
    (a, b) => stageOrder[a as Task["stage"]] - stageOrder[b as Task["stage"]]
  ) as Task["stage"][];

  return (
    <div className="surface" style={{ padding: "1.5rem", display: "grid", gap: "1.25rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2 className="section-title" style={{ margin: 0 }}>
          Workflow Taskboard
        </h2>
        <button className="action-button">Add Task</button>
      </div>
      <div
        style={{
          display: "grid",
          gap: "1.2rem",
          gridTemplateColumns: `repeat(${orderedStages.length}, minmax(220px, 1fr))`,
          overflowX: "auto"
        }}
      >
        {orderedStages.map((stage) => (
          <div className="kanban-column" key={stage}>
            <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>
              {stage[0].toUpperCase() + stage.slice(1)} · {grouped[stage].length}
            </div>
            {grouped[stage].map((task) => (
              <div className="kanban-card" key={task.id}>
                <div style={{ fontWeight: 600 }}>{task.title}</div>
                <div className="muted" style={{ fontSize: "0.8rem" }}>
                  {task.owner}
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    padding: "0.25rem 0.6rem",
                    borderRadius: "999px",
                    background: statusPalette[task.status].color,
                    justifySelf: "flex-start"
                  }}
                >
                  {statusPalette[task.status].label}
                </div>
                <div className="muted" style={{ fontSize: "0.8rem" }}>
                  Due {format(new Date(task.dueDate), "d MMM")}
                </div>
                {task.notes && (
                  <div
                    style={{
                      background: "rgba(0, 85, 255, 0.08)",
                      padding: "0.5rem 0.75rem",
                      borderRadius: "12px",
                      fontSize: "0.75rem",
                      color: "var(--primary-dark)"
                    }}
                  >
                    {task.notes}
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
