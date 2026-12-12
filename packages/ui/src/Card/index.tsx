import { clsx } from "clsx";
import type { ComponentProps } from "react";
import styles from "./index.module.css";

type CardProps = Omit<ComponentProps<"div">, "className" | "style"> & {
  /** 内側の余白。`none` なら中身を端まで広げる */
  padding?: "none" | "medium";
};

/** 背景から一段浮かせて内容をまとめる枠。ランドマークにするときは `role="region"` と `aria-label` を指定する */
export const Card = ({ padding = "medium", ...props }: CardProps) => (
  <div {...props} className={clsx(styles.card, padding === "medium" && styles.medium)} />
);
