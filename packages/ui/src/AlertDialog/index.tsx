import type { ComponentProps, ReactNode } from "react";
import styles from "./index.module.css";
import { Button } from "../Button/index.tsx";
import { Modal } from "../Modal/index.tsx";

type AlertDialogProps = Omit<ComponentProps<typeof Modal>, "title" | "role" | "children"> & {
  /** 見出し。「〜しますか？」のように、確認したいことを書く */
  title: string;
  /** 確認する内容の説明 */
  children: ReactNode;
  /** 実行するボタンのラベル */
  confirmLabel: string;
  /** キャンセルするボタンのラベル */
  cancelLabel?: string;
  /** 実行するボタンの見た目。削除など取り消せない操作は `danger` にする */
  variant?: "primary" | "danger";
  /** 実行するボタンを押したときに呼ばれる。Promise を返すと、解決するまで処理中にしてから閉じる */
  onConfirm: () => void | Promise<void>;
};

/**
 * 操作を実行する前に確認するダイアログ。開くとキャンセルのボタンにフォーカスする。
 * ボタンで開くときは `Modal.Trigger` で包み、それ以外は `isOpen` と `onOpenChange` で開閉する。
 * `Modal` をもとにしている
 */
export const AlertDialog = ({
  title,
  children,
  confirmLabel,
  cancelLabel = "キャンセル",
  variant = "primary",
  onConfirm,
  ...props
}: AlertDialogProps) => (
  <Modal {...props} title={title} role="alertdialog">
    {({ close }) => (
      <>
        <div className={styles.message}>{children}</div>
        <div className={styles.actions}>
          <Button autoFocus onPress={close}>
            {cancelLabel}
          </Button>
          <Button
            variant={variant}
            onPress={async () => {
              await onConfirm();
              close();
            }}
          >
            {confirmLabel}
          </Button>
        </div>
      </>
    )}
  </Modal>
);
