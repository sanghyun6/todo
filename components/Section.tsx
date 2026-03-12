"use client";

import { useDroppable } from "@dnd-kit/core";
import { SectionId } from "@/lib/types";

interface SectionProps {
  id: SectionId;
  title: string;
  children: React.ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: `section-${id}`,
  });

  return (
    <section
      ref={setNodeRef}
      className={`
        flex min-h-[120px] flex-col rounded-xl border-2 border-dashed p-4 transition-colors
        ${isOver ? "border-zinc-400 bg-zinc-50" : "border-zinc-200 bg-zinc-50/50"}
      `}
    >
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        {title}
      </h2>
      <div className="flex flex-1 flex-col gap-2">{children}</div>
    </section>
  );
}
