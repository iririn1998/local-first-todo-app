import {
  Cell as AriaCell,
  type CellProps as AriaCellProps,
  composeRenderProps,
} from "react-aria-components";
import styles from "./index.module.css";
import { TextInputScope } from "../TextInputScope/index.tsx";

type TableCellProps = Omit<AriaCellProps, "className" | "style"> & {
  /**
   * セルの中に文字を入力する欄があるなら true。
   * フォーカスがセルの中にある間は、矢印キーや Tab キーで表の中を移動せず、入力欄に任せる
   */
  allowsTextInput?: boolean;
};

/** 表の本体のセル。内容は 1 行目の文字の位置で揃う。複数の列にまたがるときは `colSpan` を指定する */
export const TableCell = ({
  allowsTextInput = false,
  colSpan = 1,
  children,
  ...props
}: TableCellProps) => (
  <AriaCell {...props} colSpan={colSpan} className={styles.cell}>
    {composeRenderProps(children, (children) =>
      allowsTextInput ? <TextInputScope>{children}</TextInputScope> : children,
    )}
  </AriaCell>
);
