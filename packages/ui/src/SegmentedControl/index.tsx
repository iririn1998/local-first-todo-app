import {
  ToggleButton as AriaToggleButton,
  ToggleButtonGroup as AriaToggleButtonGroup,
  type ToggleButtonGroupProps as AriaToggleButtonGroupProps,
  type Key,
} from "react-aria-components";
import styles from "./index.module.css";

type SegmentedControlItem<K extends Key> = {
  /** 選択肢を識別する値 */
  id: K;
  /** 表示名 */
  label: string;
  /** 表示名の横に添える件数 */
  count?: number;
};

type SegmentedControlProps<K extends Key> = Omit<
  AriaToggleButtonGroupProps,
  | "children"
  | "className"
  | "style"
  | "orientation"
  | "selectionMode"
  | "disallowEmptySelection"
  | "selectedKeys"
  | "defaultSelectedKeys"
  | "onSelectionChange"
> & {
  /** 選択肢。並べた順に表示する */
  items: readonly SegmentedControlItem<K>[];
  /** 選択中の値 */
  value?: K;
  /** 選択中の値の初期値。`value` を指定しないときに使う */
  defaultValue?: K;
  /** 選択肢を選んだときに呼ばれる */
  onChange?: (value: K) => void;
};

/**
 * 選択肢から 1 つを選んで表示を切り替えるボタンの並び。`aria-label` で何を切り替えるかを指定する。
 * React Aria Components の ToggleButtonGroup をもとにしている
 */
export const SegmentedControl = <K extends Key>({
  items,
  value,
  defaultValue,
  onChange,
  ...props
}: SegmentedControlProps<K>) => (
  <AriaToggleButtonGroup
    {...props}
    selectionMode="single"
    disallowEmptySelection
    selectedKeys={value === undefined ? undefined : [value]}
    defaultSelectedKeys={defaultValue === undefined ? undefined : [defaultValue]}
    onSelectionChange={(keys) => {
      const item = items.find(({ id }) => keys.has(id));
      if (item) onChange?.(item.id);
    }}
    className={styles.segmentedControl}
  >
    {items.map((item) => (
      <AriaToggleButton key={item.id} id={item.id} className={styles.item}>
        {item.label}
        {item.count !== undefined && <span className={styles.count}>{item.count}</span>}
      </AriaToggleButton>
    ))}
  </AriaToggleButtonGroup>
);
