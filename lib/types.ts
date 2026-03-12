export type SectionId = "past" | "today" | "future";

export interface Task {
  id: string;
  title: string;
  dueDate: string | null; // YYYY-MM-DD
  completed: boolean;
  completedAt: string | null; // ISO string
}

export function getTodayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getTomorrowStr(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function getSection(task: Task): SectionId {
  const today = getTodayStr();
  if (task.completed) return "past";
  if (task.dueDate) {
    if (task.dueDate < today) return "past"; // missed
    if (task.dueDate > today) return "future";
  }
  return "today";
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr + "T12:00:00");
  const today = getTodayStr();
  const tomorrow = getTomorrowStr();
  if (dateStr === today) return "Today";
  if (dateStr === tomorrow) return "Tomorrow";
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}
