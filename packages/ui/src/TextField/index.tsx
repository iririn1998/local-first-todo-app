import { clsx } from "clsx";
import {
  Input as AriaInput,
  Label as AriaLabel,
  TextArea as AriaTextArea,
  TextField as AriaTextField,
  type TextFieldProps as AriaTextFieldProps,
} from "react-aria-components";
import styles from "./index.module.css";

type TextFieldProps = Omit<AriaTextFieldProps, "children" | "className" | "style"> & {
  /** ラベル。省略するときは `aria-label` か `aria-labelledby` で入力欄の名前を指定する */
  label?: string;
  /** ラベルの位置。`side` なら入力欄の左に並べる */
  labelPosition?: "top" | "side";
  /** 入力欄が空のときに表示する文字列 */
  placeholder?: string;
  /** true なら複数行の入力欄にする */
  multiline?: boolean;
  /** 複数行の入力欄の行数 */
  rows?: number;
};

/** 文字列を入力する欄。`type` で日付などの入力にもできる。React Aria Components の TextField をもとにしている */
export const TextField = ({
  label,
  labelPosition = "top",
  placeholder,
  multiline = false,
  rows,
  ...props
}: TextFieldProps) => (
  <AriaTextField
    {...props}
    className={clsx(styles.textField, labelPosition === "side" && styles.side)}
  >
    {label && <AriaLabel className={styles.label}>{label}</AriaLabel>}
    {multiline ? (
      <AriaTextArea
        className={clsx(styles.input, styles.textArea)}
        placeholder={placeholder}
        rows={rows}
      />
    ) : (
      <AriaInput className={styles.input} placeholder={placeholder} />
    )}
  </AriaTextField>
);
