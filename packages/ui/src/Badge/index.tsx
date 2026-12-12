import { clsx } from "clsx";
import type { ReactNode } from "react";
import styles from "./index.module.css";

type BadgeProps = {
  /** 色合い */
  tone?: "neutral" | "warning" | "danger";
  /** 表示する内容 */
  children: ReactNode;
};

/** 状態や分類を示す小さなラベル */
export const Badge = ({ tone = "neutral", children }: BadgeProps) => (
  <span className={clsx(styles.badge, styles[tone])}>{children}</span>
);
