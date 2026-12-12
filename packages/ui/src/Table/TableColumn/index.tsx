import { clsx } from "clsx";
import {
  Column as AriaColumn,
  type ColumnProps as AriaColumnProps,
  composeRenderProps,
} from "react-aria-components";
import styles from "./index.module.css";

type TableColumnProps = Omit<AriaColumnProps, "className" | "style" | "width"> & {
  /**
   * 列の幅。`fill` なら残りの幅をすべて使い、狭い画面でも読める幅を保つ。
   * `fit` なら `fill` の列に幅を譲り、内容を折り返せるところで折り返して狭くなる
   */
  width?: "fit" | "fill";
  /** 見出しを画面に表示しないなら true。読み上げでは列の名前として使われる */
  isLabelHidden?: boolean;
};

/** 列の見出し。行の名前として読み上げる列には `isRowHeader` を指定する */
export const TableColumn = ({
  width = "fit",
  isLabelHidden = false,
  children,
  ...props
}: TableColumnProps) => (
  <AriaColumn {...props} className={clsx(styles.column, width === "fill" && styles.fill)}>
    {composeRenderProps(children, (children) =>
      isLabelHidden ? <span className="visually-hidden">{children}</span> : children,
    )}
  </AriaColumn>
);
