import type { ComponentProps } from "react";
import styles from "./index.module.css";

type CardProps = Omit<ComponentProps<"div">, "className" | "style">;

/** 背景から一段浮かせて内容をまとめる枠。ランドマークにするときは `role="region"` と `aria-label` を指定する */
export const Card = (props: CardProps) => <div {...props} className={styles.card} />;
