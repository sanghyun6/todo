"use client";

import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { Task } from "@/lib/types";
import { formatDate } from "@/lib/types";

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: `task-${task.id}`,
    data: { task },
  });

  const style = transform
    ? { transform: CSS.Translate.toString(transform) }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        flex items-center justify-between gap-2 rounded-lg border bg-white px-3 py-2.5
        text-sm shadow-sm transition-shadow
        ${isDragging ? "opacity-80 shadow-md" : "cursor-grab active:cursor-grabbing"}
        ${task.completed ? "border-zinc-200 text-zinc-500" : "border-zinc-200 text-zinc-900"}
      `}
    >
      <span className={task.completed ? "line-through" : ""}>{task.title}</span>
      {task.dueDate && (
        <span className="shrink-0 text-xs text-zinc-400">
          {formatDate(task.dueDate)}
        </span>
      )}
    </div>
  );
}
