import {
  TableBody as AriaTableBody,
  type TableBodyProps as AriaTableBodyProps,
} from "react-aria-components";

type TableBodyProps<T extends object> = Omit<AriaTableBodyProps<T>, "className" | "style">;

/** 表の本体。`Table.Row` を children で渡す */
export const TableBody = <T extends object>(props: TableBodyProps<T>) => (
  <AriaTableBody {...props} />
);
