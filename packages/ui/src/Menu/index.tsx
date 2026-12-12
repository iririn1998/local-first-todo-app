import {
  Menu as AriaMenu,
  type MenuProps as AriaMenuProps,
  Popover as AriaPopover,
  type PopoverProps as AriaPopoverProps,
} from "react-aria-components";
import styles from "./index.module.css";
import { MenuItem } from "./MenuItem/index.tsx";
import { MenuTrigger } from "./MenuTrigger/index.tsx";

type MenuProps<T extends object> = Omit<AriaMenuProps<T>, "className" | "style"> & {
  /** 開くボタンに対するパネルの位置 */
  placement?: AriaPopoverProps["placement"];
};

/**
 * ボタンから開くパネルに、操作の一覧を並べるメニュー。`Menu.Item` を children で渡し、`Menu.Trigger` で開くボタンと一緒に包む。
 * 矢印キーで項目を移動し、Enter キーで選ぶ。React Aria Components の MenuTrigger・Popover・Menu をもとにしている
 * @example
 * <Menu.Trigger>
 *   <Button aria-label="操作">⋯</Button>
 *   <Menu>
 *     <Menu.Item onAction={edit}>編集</Menu.Item>
 *     <Menu.Item variant="danger" onAction={remove}>削除</Menu.Item>
 *   </Menu>
 * </Menu.Trigger>
 */
export const Menu = <T extends object>({ placement = "bottom end", ...props }: MenuProps<T>) => (
  <AriaPopover placement={placement} className={styles.popover}>
    <AriaMenu {...props} className={styles.menu} />
  </AriaPopover>
);

Menu.Trigger = MenuTrigger;
Menu.Item = MenuItem;
