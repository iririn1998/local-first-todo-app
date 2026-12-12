import { clsx } from "clsx";
import {
  MenuItem as AriaMenuItem,
  type MenuItemProps as AriaMenuItemProps,
} from "react-aria-components";
import styles from "./index.module.css";

type MenuItemProps<T extends object> = Omit<AriaMenuItemProps<T>, "className" | "style"> & {
  /** 見た目の種類。`danger` は削除など取り消せない操作に使う */
  variant?: "default" | "danger";
};

/** メニューの項目。選んだときの処理は `onAction` で渡す */
export const MenuItem = <T extends object>({ variant = "default", ...props }: MenuItemProps<T>) => (
  <AriaMenuItem {...props} className={clsx(styles.item, variant === "danger" && styles.danger)} />
);
