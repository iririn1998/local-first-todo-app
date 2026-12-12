import { Skeleton, Table } from "@packages/ui";
import styles from "./TodoListSkeleton.module.css";
import TodoTable from "./TodoTable.tsx";

const rows = ["first", "second", "third"] as const;

type TodoListSkeletonProps = {
  /** 表示するなら true。false でも同じ大きさの領域を確保し、表示したときに画面の位置がずれないようにする */
  visible: boolean;
};

/** TODO の一覧を読み込んでいる間に、一覧と同じ形で表示するプレースホルダー。操作も読み上げもできない */
const TodoListSkeleton = ({ visible }: TodoListSkeletonProps) => (
  <div className={styles.skeleton} data-visible={visible} inert>
    <div className={styles.toolbar}>
      <span className={styles.filter}>
        <Skeleton />
      </span>
    </div>
    <TodoTable>
      {rows.map((row) => (
        <Table.Row key={row} id={row}>
          <Table.Cell>
            <span className={styles.checkbox}>
              <Skeleton />
            </span>
          </Table.Cell>
          <Table.Cell>
            <span className={styles.title} data-row={row}>
              <Skeleton />
            </span>
          </Table.Cell>
          <Table.Cell>
            <span className={styles.priority}>
              <Skeleton />
            </span>
          </Table.Cell>
          <Table.Cell>
            <span className={styles.due}>
              <Skeleton />
            </span>
          </Table.Cell>
          <Table.Cell>
            <span className={styles.actions}>
              <Skeleton />
            </span>
          </Table.Cell>
        </Table.Row>
      ))}
    </TodoTable>
    <div className={styles.summary}>
      <span className={styles.count}>
        <Skeleton />
      </span>
    </div>
  </div>
);

export default TodoListSkeleton;
