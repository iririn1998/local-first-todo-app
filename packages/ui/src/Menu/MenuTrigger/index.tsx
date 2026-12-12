import {
  MenuTrigger as AriaMenuTrigger,
  type MenuTriggerProps as AriaMenuTriggerProps,
} from "react-aria-components";

/** 開くボタンと `Menu` を children で渡す。ボタンを押すとパネルが開き、項目を選ぶか外側を押すと閉じる */
export const MenuTrigger = (props: AriaMenuTriggerProps) => <AriaMenuTrigger {...props} />;
