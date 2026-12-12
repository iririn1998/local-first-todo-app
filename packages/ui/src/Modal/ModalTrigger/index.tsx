import {
  DialogTrigger as AriaDialogTrigger,
  type DialogTriggerProps as AriaDialogTriggerProps,
} from "react-aria-components";

/** 開くボタンと `Modal` を children で渡す。ボタンを押すと開き、閉じるとボタンにフォーカスが戻る */
export const ModalTrigger = (props: AriaDialogTriggerProps) => <AriaDialogTrigger {...props} />;
