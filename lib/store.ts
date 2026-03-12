"use client";

import { Task, SectionId, getTodayStr, getTomorrowStr } from "./types";

const STORAGE_KEY = "todo-tasks";

export function loadTasks(): Task[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveTasks(tasks: Task[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function moveTaskToSection(
  tasks: Task[],
  taskId: string,
  section: SectionId
): Task[] {
  const today = getTodayStr();
  const tomorrow = getTomorrowStr();
  return tasks.map((t) => {
    if (t.id !== taskId) return t;
    switch (section) {
      case "past":
        return {
          ...t,
          completed: true,
          completedAt: new Date().toISOString(),
        };
      case "today":
        return {
          ...t,
          completed: false,
          completedAt: null,
          dueDate: today,
        };
      case "future":
        return {
          ...t,
          completed: false,
          completedAt: null,
          dueDate: t.dueDate && t.dueDate > today ? t.dueDate : tomorrow,
        };
      default:
        return t;
    }
  });
}
