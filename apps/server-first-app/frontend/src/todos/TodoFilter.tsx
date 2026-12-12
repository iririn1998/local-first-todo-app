import { SegmentedControl } from "@packages/ui";

/** 一覧に表示する TODO の絞り込み条件 */
export type Filter = "active" | "completed";

const filters: readonly { value: Filter; label: string }[] = [
  { value: "active", label: "未完了" },
  { value: "completed", label: "完了済み" },
];

type TodoFilterProps = {
  /** 選択中の絞り込み条件 */
  value: Filter;
  /** 絞り込み条件ごとの TODO の件数 */
  counts: Readonly<Record<Filter, number>>;
  /** 絞り込み条件を選んだときに呼ばれる */
  onChange: (filter: Filter) => void;
};

/** TODO の一覧の絞り込み条件を切り替えるボタン */
const TodoFilter = ({ value, counts, onChange }: TodoFilterProps) => (
  <SegmentedControl
    aria-label="表示する TODO"
    items={filters.map((filter) => ({
      id: filter.value,
      label: filter.label,
      count: counts[filter.value],
    }))}
    value={value}
    onChange={onChange}
  />
);

export default TodoFilter;
