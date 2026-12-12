import { clsx } from "clsx";
import type { ReactNode } from "react";
import styles from "./index.module.css";

type AlertProps = {
  /** 色合い */
  tone?: "warning" | "danger";
  /** 知らせる内容 */
  children: ReactNode;
  /** 右端に置く操作。閉じるボタンや再試行のボタンなど */
  action?: ReactNode;
};

/** 操作の失敗や注意を知らせる帯。`role="alert"` なので、表示するとすぐに読み上げられる */
export const Alert = ({ tone = "danger", children, action }: AlertProps) => (
  <div className={clsx(styles.alert, styles[tone])} role="alert">
    <div className={styles.content}>{children}</div>
    {action}
  </div>
);
