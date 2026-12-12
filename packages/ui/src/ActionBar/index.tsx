import { type ReactNode, useId, useState } from "react";
import {
  Toolbar as AriaToolbar,
  type ToolbarProps as AriaToolbarProps,
} from "react-aria-components";
import styles from "./index.module.css";

type ActionBarProps = Omit<
  AriaToolbarProps,
  "children" | "className" | "style" | "aria-label" | "aria-labelledby"
> & {
  /** 表示するなら true。false にするとフェードアウトし、操作も読み上げもできなくなる */
  isOpen: boolean;
  /** 操作の対象。「3 件を選択中」など。ツールバーの名前としても読み上げられる */
  label: string;
  /** ラベルの右に並べる操作のボタン */
  children: ReactNode;
};

/**
 * 一覧で選んだ項目への一括操作などを並べる、浮かせて表示する操作のバー。
 * 親の要素の幅いっぱいに広がるので、画面の下部に固定するなどの配置と幅は親の要素で決める。
 * 矢印キーでボタンを移動する。閉じてフェードアウトする間は、閉じる直前の内容を表示し続ける。
 * React Aria Components の Toolbar をもとにしている
 */
export const ActionBar = ({ isOpen, label, children, ...props }: ActionBarProps) => {
  const labelId = useId();
  const [lastOpenContent, setLastOpenContent] = useState({ label, children });
  if (isOpen && (lastOpenContent.label !== label || lastOpenContent.children !== children)) {
    setLastOpenContent({ label, children });
  }
  const content = isOpen ? { label, children } : lastOpenContent;

  return (
    <div className={styles.container} data-open={isOpen || undefined} inert={!isOpen}>
      <AriaToolbar {...props} aria-labelledby={labelId} className={styles.actionBar}>
        <span id={labelId} className={styles.label}>
          {content.label}
        </span>
        <div className={styles.actions}>{content.children}</div>
      </AriaToolbar>
    </div>
  );
};
