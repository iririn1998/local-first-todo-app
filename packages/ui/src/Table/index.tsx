import { Table as AriaTable, type TableProps as AriaTableProps } from "react-aria-components";
import styles from "./index.module.css";
import { TableBody } from "./TableBody/index.tsx";
import { TableCell } from "./TableCell/index.tsx";
import { TableColumn } from "./TableColumn/index.tsx";
import { TableHeader } from "./TableHeader/index.tsx";
import { TableRow } from "./TableRow/index.tsx";

type TableProps = Omit<AriaTableProps, "className" | "style">;

/**
 * 行と列で情報を並べる表。`aria-label` で名前を指定し、`Table.Header` と `Table.Body` を children で渡す。
 * 表の中は矢印キーでセルを移動する。幅が足りないときは横にスクロールする。
 * `selectionMode="multiple"` で行を選べるようにし、`Checkbox` に `slot="selection"` を付けて列の見出しと行に置くと、全選択と行の選択のチェックボックスになる。
 * React Aria Components の Table をもとにしている
 * @example
 * <Table aria-label="タスク">
 *   <Table.Header>
 *     <Table.Column width="fill" isRowHeader>タイトル</Table.Column>
 *     <Table.Column>状態</Table.Column>
 *   </Table.Header>
 *   <Table.Body>
 *     <Table.Row id="1">
 *       <Table.Cell>企画書のレビューを依頼する</Table.Cell>
 *       <Table.Cell>対応中</Table.Cell>
 *     </Table.Row>
 *   </Table.Body>
 * </Table>
 */
export const Table = (props: TableProps) => (
  <div className={styles.container}>
    <AriaTable {...props} className={styles.table} />
  </div>
);

Table.Header = TableHeader;
Table.Column = TableColumn;
Table.Body = TableBody;
Table.Row = TableRow;
Table.Cell = TableCell;
