import { useTransition } from "react";
import {
  Checkbox as AriaCheckbox,
  type CheckboxProps as AriaCheckboxProps,
  composeRenderProps,
} from "react-aria-components";
import styles from "./index.module.css";
import { Spinner } from "../Spinner/index.tsx";

type CheckboxProps = Omit<
  AriaCheckboxProps,
  "onChange" | "isIndeterminate" | "className" | "style"
> & {
  /** 切り替えたときに呼ばれる。Promise を返すと、解決するまで処理中になり、切り替えられなくなってスピナーを表示する */
  onChange?: (isSelected: boolean) => void | Promise<void>;
};

/**
 * オンとオフを切り替えるチェックボックス。ラベルは children で渡す。
 * ラベルを表示しないときは `aria-label` か `aria-labelledby` で名前を指定する。
 * React Aria Components の Checkbox をもとにしている
 */
export const Checkbox = ({ onChange, isReadOnly, children, ...props }: CheckboxProps) => {
  const [isPending, startTransition] = useTransition();

  return (
    <AriaCheckbox
      {...props}
      isReadOnly={isReadOnly || isPending}
      data-pending={isPending || undefined}
      onChange={
        onChange &&
        ((isSelected) => {
          const result = onChange(isSelected);
          if (result instanceof Promise) {
            startTransition(() => result);
          }
        })
      }
      className={styles.checkbox}
    >
      {composeRenderProps(children, (children) => (
        <>
          <span className={styles.indicator}>
            <span className={styles.box}>
              <span className={styles.check} />
            </span>
            {isPending && (
              <span className={styles.spinner}>
                <Spinner />
              </span>
            )}
          </span>
          {children}
        </>
      ))}
    </AriaCheckbox>
  );
};
