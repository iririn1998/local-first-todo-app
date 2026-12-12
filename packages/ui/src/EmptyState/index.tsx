import type { ComponentProps, ReactNode } from "react";
import styles from "./index.module.css";

type EmptyStateProps = Omit<ComponentProps<"div">, "title" | "className" | "style"> & {
  /** 見出し */
  title?: string;
  /** 説明の下に置く操作。再読み込みのボタンなど */
  action?: ReactNode;
};

/** 表示する内容がないときや読み込めなかったときに、領域の中央に表示するメッセージ。説明は children で渡す */
export const EmptyState = ({ title, action, children, ...props }: EmptyStateProps) => (
  <div {...props} className={styles.emptyState}>
    {title && <p className={styles.title}>{title}</p>}
    {children && <div>{children}</div>}
    {action && <div className={styles.action}>{action}</div>}
  </div>
);
