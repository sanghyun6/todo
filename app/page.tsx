"use client";

import { useState, useEffect, useCallback } from "react";
import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { Task, getSection, getTodayStr, SectionId } from "@/lib/types";
import { loadTasks, saveTasks, moveTaskToSection } from "@/lib/store";
import { Section } from "@/components/Section";
import { TaskCard } from "@/components/TaskCard";
import { AddTaskInput } from "@/components/AddTaskInput";

function partition(tasks: Task[]) {
  const past: Task[] = [];
  const today: Task[] = [];
  const future: Task[] = [];
  for (const t of tasks) {
    const section = getSection(t);
    if (section === "past") past.push(t);
    else if (section === "today") today.push(t);
    else future.push(t);
  }
  return { past, today, future };
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTasks(loadTasks());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) saveTasks(tasks);
  }, [tasks, mounted]);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;
    const taskId = String(active.id).replace(/^task-/, "");
    const overId = String(over.id);
    if (!overId.startsWith("section-")) return;
    const section = overId.replace("section-", "") as SectionId;
    setTasks((prev) => moveTaskToSection(prev, taskId, section));
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor)
  );

  const addTask = useCallback((title: string) => {
    const task: Task = {
      id: crypto.randomUUID(),
      title,
      dueDate: getTodayStr(),
      completed: false,
      completedAt: null,
    };
    setTasks((prev) => [...prev, task]);
  }, []);

  const { past, today, future } = partition(tasks);

  return (
    <div className="min-h-screen bg-zinc-100">
      <div className="mx-auto max-w-2xl px-4 py-10">
        <header className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-800">
            Todo
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Drag tasks between Past, Today, and Future.
          </p>
        </header>

        <DndContext onDragEnd={handleDragEnd} sensors={sensors}>
          <div className="grid gap-6">
            <Section id="past" title="Past">
              {past.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </Section>

            <Section id="today" title="Today">
              <AddTaskInput onAdd={addTask} />
              {today.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </Section>

            <Section id="future" title="Future">
              {future.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </Section>
          </div>
        </DndContext>
      </div>
    </div>
  );
}
