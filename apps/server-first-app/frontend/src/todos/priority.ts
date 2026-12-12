import type { Badge } from "@packages/ui";
import type { ComponentProps } from "react";
import type { Priority } from "../api/todos.ts";

/** 優先度を高い順に並べたもの */
export const priorities: readonly Priority[] = ["high", "medium", "low"];

/** 優先度の表示名 */
export const priorityLabels: Readonly<Record<Priority, string>> = {
  high: "高",
  medium: "中",
  low: "低",
};

/** 優先度を表示するバッジの色合い */
export const priorityTones: Readonly<
  Record<Priority, NonNullable<ComponentProps<typeof Badge>["tone"]>>
> = {
  high: "danger",
  medium: "warning",
  low: "neutral",
};
