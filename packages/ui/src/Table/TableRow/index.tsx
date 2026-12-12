import type { Ref } from "react";
import { Row as AriaRow, type RowProps as AriaRowProps } from "react-aria-components";
import styles from "./index.module.css";

type TableRowProps<T extends object> = Omit<AriaRowProps<T>, "className" | "style"> & {
  /** 行の要素への参照 */
  ref?: Ref<HTMLTableRowElement>;
  /** 強調するなら true。追加した直後の行を目立たせるときなどに使う。false に戻すとフェードアウトする */
  isHighlighted?: boolean;
};

/**
 * 表の本体の行。`Table.Cell` を列の数だけ children で渡す。
 * ビュートランジションの中で追加・削除・移動すると、行ごとにアニメーションする
 */
export const TableRow = <T extends object>({
  isHighlighted = false,
  ...props
}: TableRowProps<T>) => (
  <AriaRow {...props} className={styles.row} data-highlighted={isHighlighted || undefined} />
);
