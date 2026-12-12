import type { ReactNode } from "react";
import {
  Dialog as AriaDialog,
  type DialogRenderProps as AriaDialogRenderProps,
  Heading as AriaHeading,
  Modal as AriaModal,
  ModalOverlay as AriaModalOverlay,
  type ModalOverlayProps as AriaModalOverlayProps,
} from "react-aria-components";
import styles from "./index.module.css";
import { ModalTrigger } from "./ModalTrigger/index.tsx";
import { Button } from "../Button/index.tsx";

type ModalProps = Omit<AriaModalOverlayProps, "children" | "className" | "style"> & {
  /** 見出し。読み上げではダイアログの名前として使われる */
  title: string;
  /** ダイアログの役割。操作の確認や警告など、応答を求めるときは `alertdialog` にする */
  role?: "dialog" | "alertdialog";
  /** 内容。関数を渡すと、ダイアログを閉じる関数を受け取れる */
  children: ReactNode | ((opts: AriaDialogRenderProps) => ReactNode);
};

/**
 * 画面の手前に重ねて表示するダイアログ。開いている間は背後を操作できない。
 * 右上の閉じるボタン、Escape キー、ダイアログの外側を押すと閉じる。外側で閉じたくないときは `isDismissable={false}` を指定する。
 * ボタンで開くときは `Modal.Trigger` で包み、それ以外は `isOpen` と `onOpenChange` で開閉する。
 * React Aria Components の ModalOverlay・Modal・Dialog をもとにしている
 * @example
 * <Modal.Trigger>
 *   <Button>追加</Button>
 *   <Modal title="タスクの追加">
 *     {({ close }) => <TaskForm onDone={close} />}
 *   </Modal>
 * </Modal.Trigger>
 */
export const Modal = ({
  title,
  role = "dialog",
  isDismissable = true,
  children,
  ...props
}: ModalProps) => (
  <AriaModalOverlay {...props} isDismissable={isDismissable} className={styles.overlay}>
    <AriaModal className={styles.modal}>
      <AriaDialog role={role} className={styles.dialog}>
        {(renderProps) => (
          <>
            <div className={styles.header}>
              <AriaHeading slot="title" className={styles.title}>
                {title}
              </AriaHeading>
              <Button slot="close" variant="ghost" size="small" shape="circle" aria-label="閉じる">
                ×
              </Button>
            </div>
            {typeof children === "function" ? children(renderProps) : children}
          </>
        )}
      </AriaDialog>
    </AriaModal>
  </AriaModalOverlay>
);

Modal.Trigger = ModalTrigger;
