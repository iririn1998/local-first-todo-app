import { useTransition } from "react";
import {
  CheckboxButton as AriaCheckboxButton,
  type CheckboxButtonProps as AriaCheckboxButtonProps,
  CheckboxField as AriaCheckboxField,
  type CheckboxFieldProps as AriaCheckboxFieldProps,
  composeRenderProps,
} from "react-aria-components";
import styles from "./index.module.css";
import { Spinner } from "../Spinner/index.tsx";

type CheckboxProps = Omit<
  AriaCheckboxFieldProps,
  "onChange" | "isIndeterminate" | "children" | "className" | "style"
> & {
  /** ラベル */
  children?: AriaCheckboxButtonProps["children"];
  /** 切り替えたときに呼ばれる。Promise を返すと、解決するまで処理中になり、切り替えられなくなってスピナーを表示する */
  onChange?: (isSelected: boolean) => void | Promise<void>;
};

/**
 * オンとオフを切り替えるチェックボックス。ラベルは children で渡す。
 * ラベルを表示しないときは `aria-label` か `aria-labelledby` で名前を指定する。
 * React Aria Components の CheckboxField と CheckboxButton をもとにしている
 */
export const Checkbox = ({ onChange, isReadOnly, children, ...props }: CheckboxProps) => {
  const [isPending, startTransition] = useTransition();

  return (
    <AriaCheckboxField
      {...props}
      isReadOnly={isReadOnly || isPending}
      onChange={
        onChange &&
        ((isSelected) => {
          const result = onChange(isSelected);
          if (result instanceof Promise) {
            startTransition(() => result);
          }
        })
      }
      className={styles.field}
    >
      <AriaCheckboxButton data-pending={isPending || undefined} className={styles.checkbox}>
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
      </AriaCheckboxButton>
    </AriaCheckboxField>
  );
};
