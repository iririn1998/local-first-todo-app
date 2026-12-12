import { Checkbox, Table } from "@packages/ui";
import type { ComponentProps, ReactNode } from "react";

type TodoTableProps = Pick<ComponentProps<typeof Table>, "selectedKeys" | "onSelectionChange"> & {
  /** 表の本体に並べる行 */
  children: ReactNode;
};

/**
 * TODO の一覧の表。列の見出しを表示し、行は `children` で受け取る。
 * 先頭の列のチェックボックスで行を選べ、見出しのチェックボックスですべての行を選べる
 */
const TodoTable = ({ children, ...props }: TodoTableProps) => (
  <Table {...props} aria-label="TODO の一覧" selectionMode="multiple">
    <Table.Header>
      <Table.Column>
        <Checkbox slot="selection" />
      </Table.Column>
      <Table.Column width="fill" isRowHeader>
        タイトル
      </Table.Column>
      <Table.Column>優先度</Table.Column>
      <Table.Column>期限</Table.Column>
      <Table.Column isLabelHidden>操作</Table.Column>
    </Table.Header>
    <Table.Body>{children}</Table.Body>
  </Table>
);

export default TodoTable;
