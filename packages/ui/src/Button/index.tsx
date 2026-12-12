import { clsx } from "clsx";
import { useTransition } from "react";
import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
  composeRenderProps,
  type PressEvent,
} from "react-aria-components";
import styles from "./index.module.css";
import { Spinner } from "../Spinner/index.tsx";

type ButtonProps = Omit<AriaButtonProps, "onPress" | "isPending" | "className" | "style"> & {
  /** 見た目の種類 */
  variant?: "primary" | "secondary" | "ghost" | "danger";
  /** 大きさ */
  size?: "medium" | "small";
  /** 形。`circle` は記号やアイコンだけのボタンに使い、正円にする。名前は `aria-label` で指定する */
  shape?: "rounded" | "circle";
  /** 押したときに呼ばれる。Promise を返すと、解決するまで処理中になり、押せなくなってスピナーを表示する */
  onPress?: (event: PressEvent) => void | Promise<void>;
};

/** アプリ全体で使うボタン。React Aria Components の Button をもとにしている */
export const Button = ({
  variant = "secondary",
  size = "medium",
  shape = "rounded",
  onPress,
  children,
  ...props
}: ButtonProps) => {
  const [isPending, startTransition] = useTransition();

  return (
    <AriaButton
      {...props}
      isPending={isPending}
      onPress={
        onPress &&
        ((event) => {
          const result = onPress(event);
          if (result instanceof Promise) {
            startTransition(() => result);
          }
        })
      }
      className={clsx(
        styles.button,
        styles[variant],
        styles[size],
        shape === "circle" && styles.circle,
      )}
    >
      {composeRenderProps(children, (children, { isPending }) => (
        <>
          <span className={styles.label}>{children}</span>
          {isPending && (
            <span className={styles.spinner}>
              <Spinner size={size} />
            </span>
          )}
        </>
      ))}
    </AriaButton>
  );
};
