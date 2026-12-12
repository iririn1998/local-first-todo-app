import {
  TableHeader as AriaTableHeader,
  type TableHeaderProps as AriaTableHeaderProps,
} from "react-aria-components";
import styles from "./index.module.css";

type TableHeaderProps<T extends object> = Omit<AriaTableHeaderProps<T>, "className" | "style">;

/** 表の見出しの行。`Table.Column` を children で渡す */
export const TableHeader = <T extends object>(props: TableHeaderProps<T>) => (
  <AriaTableHeader {...props} className={styles.header} />
);
