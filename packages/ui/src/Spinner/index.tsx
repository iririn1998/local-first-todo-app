import { clsx } from "clsx";
import styles from "./index.module.css";

type SpinnerProps = {
  /** 大きさ */
  size?: "medium" | "small";
};

/** 処理中であることを示す回転するインジケーター。読み上げの対象にはしないので、状態は別の方法で伝える */
export const Spinner = ({ size = "medium" }: SpinnerProps) => (
  <span className={clsx(styles.spinner, styles[size])} aria-hidden="true" />
);
