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
  <svg
    className={clsx(styles.spinner, styles[size], className)}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle className={styles.track} cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" />
    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);
