import { clsx } from "clsx";
import styles from "./index.module.css";

type SpinnerProps = {
  /** 大きさ */
  size?: "medium" | "small";
  /** 追加するクラス名 */
  className?: string;
};

/** 処理中であることを示す回転するインジケーター。読み上げの対象にはしないので、状態は別の方法で伝える */
export const Spinner = ({ size = "medium", className }: SpinnerProps) => (
  <span className={clsx(styles.spinner, styles[size], className)} aria-hidden="true" />
);
