import preview from "../../.storybook/preview.ts";
import { Badge } from "../Badge/index.tsx";
import { Button } from "../Button/index.tsx";
import { Checkbox } from "../Checkbox/index.tsx";
import { TextField } from "../TextField/index.tsx";
import { Table } from "./index.tsx";

const tasks = [
  { id: "1", title: "企画書のレビューを依頼する", status: "対応中", updatedAt: "12/10(木)" },
  { id: "2", title: "請求書を発行する", status: "未着手", updatedAt: "12/8(火)" },
  {
    id: "3",
    title:
      "とても長いタイトルのタスク。列の幅に収まらないときにどのように折り返されるかを確認するためのものです",
    status: "完了",
    updatedAt: "12/1(火)",
  },
];

type RenderTableOptions = {
  /** 強調する行の id */
  highlightedId?: string;
  /** 入力欄に置き換える行の id */
  editingId?: string;
};

const renderTable = ({ highlightedId, editingId }: RenderTableOptions = {}) => (
  <>
    <Table.Header>
      <Table.Column width="fill" isRowHeader>
        タイトル
      </Table.Column>
      <Table.Column>状態</Table.Column>
      <Table.Column>更新日</Table.Column>
      <Table.Column isLabelHidden>操作</Table.Column>
    </Table.Header>
    <Table.Body>
      {tasks.map((task) =>
        task.id === editingId ? (
          <Table.Row key={task.id} id={task.id}>
            <Table.Cell colSpan={4} allowsTextInput>
              <TextField aria-label="タイトル" defaultValue={task.title} />
            </Table.Cell>
          </Table.Row>
        ) : (
          <Table.Row key={task.id} id={task.id} isHighlighted={task.id === highlightedId}>
            <Table.Cell>{task.title}</Table.Cell>
            <Table.Cell>
              <Badge>{task.status}</Badge>
            </Table.Cell>
            <Table.Cell>{task.updatedAt}</Table.Cell>
            <Table.Cell>
              <Button variant="ghost" size="small" aria-label={`「${task.title}」を編集`}>
                編集
              </Button>
            </Table.Cell>
          </Table.Row>
        ),
      )}
    </Table.Body>
  </>
);

const meta = preview.meta({
  component: Table,
  subcomponents: {
    "Table.Header": Table.Header,
    "Table.Column": Table.Column,
    "Table.Body": Table.Body,
    "Table.Row": Table.Row,
    "Table.Cell": Table.Cell,
  },
  args: {
    "aria-label": "タスク",
    children: renderTable(),
  },
});

export const Default = meta.story();

export const Highlighted = meta.story({ args: { children: renderTable({ highlightedId: "1" }) } });

export const WithTextInput = meta.story({ args: { children: renderTable({ editingId: "2" }) } });

export const Narrow = meta.story({
  globals: { viewport: { value: "mobile1", isRotated: false } },
});

export const Selectable = meta.story({
  args: {
    selectionMode: "multiple",
    defaultSelectedKeys: ["2"],
    children: (
      <>
        <Table.Header>
          <Table.Column>
            <Checkbox slot="selection" />
          </Table.Column>
          <Table.Column width="fill" isRowHeader>
            タイトル
          </Table.Column>
          <Table.Column>状態</Table.Column>
        </Table.Header>
        <Table.Body>
          {tasks.map((task) => (
            <Table.Row key={task.id} id={task.id}>
              <Table.Cell>
                <Checkbox slot="selection" />
              </Table.Cell>
              <Table.Cell>{task.title}</Table.Cell>
              <Table.Cell>
                <Badge>{task.status}</Badge>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </>
    ),
  },
});
