import { clsx } from "clsx";
import {
  Button as AriaButton,
  Label as AriaLabel,
  ListBox as AriaListBox,
  ListBoxItem as AriaListBoxItem,
  Popover as AriaPopover,
  Select as AriaSelect,
  type SelectProps as AriaSelectProps,
  SelectValue as AriaSelectValue,
  type Key,
} from "react-aria-components";
import styles from "./index.module.css";

type SelectItem<K extends Key> = {
  /** 選択肢を識別する値 */
  id: K;
  /** 表示名 */
  label: string;
};

type SelectProps<K extends Key> = Omit<
  AriaSelectProps<SelectItem<K>>,
  | "children"
  | "className"
  | "style"
  | "items"
  | "selectionMode"
  | "value"
  | "defaultValue"
  | "onChange"
  | "selectedKey"
  | "defaultSelectedKey"
  | "onSelectionChange"
> & {
  /** ラベル。省略するときは `aria-label` か `aria-labelledby` で名前を指定する */
  label?: string;
  /** ラベルの位置。`side` なら選択欄の左に並べる */
  labelPosition?: "top" | "side";
  /** 選択肢。並べた順に表示する */
  items: readonly SelectItem<K>[];
  /** 選択中の値 */
  value?: K | null;
  /** 選択中の値の初期値。`value` を指定しないときに使う */
  defaultValue?: K | null;
  /** 選択肢を選んだときに呼ばれる */
  onChange?: (value: K) => void;
};

/** 選択肢から 1 つを選ぶドロップダウン。React Aria Components の Select をもとにしている */
export const Select = <K extends Key>({
  label,
  labelPosition = "top",
  items,
  onChange,
  ...props
}: SelectProps<K>) => (
  <AriaSelect
    {...props}
    onChange={(key) => {
      const item = items.find(({ id }) => id === key);
      if (item) onChange?.(item.id);
    }}
    className={clsx(styles.select, labelPosition === "side" && styles.side)}
  >
    {label && <AriaLabel className={styles.label}>{label}</AriaLabel>}
    <AriaButton className={styles.trigger}>
      <AriaSelectValue className={styles.value} />
      <span className={styles.chevron} aria-hidden="true" />
    </AriaButton>
    <AriaPopover className={styles.popover}>
      <AriaListBox className={styles.listBox} items={items}>
        {(item) => <AriaListBoxItem className={styles.item}>{item.label}</AriaListBoxItem>}
      </AriaListBox>
    </AriaPopover>
  </AriaSelect>
);
