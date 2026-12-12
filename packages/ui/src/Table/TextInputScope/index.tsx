import { type ReactNode, use, useEffect } from "react";
import { TableStateContext as AriaTableStateContext } from "react-aria-components";

type TextInputScopeProps = {
  /** セルの内容 */
  children: ReactNode;
};

/** フォーカスが中にある間、表のキーボード操作を止め、矢印キーや Tab キーを中の入力欄に任せる */
export const TextInputScope = ({ children }: TextInputScopeProps) => {
  const setKeyboardNavigationDisabled = use(AriaTableStateContext)?.setKeyboardNavigationDisabled;

  useEffect(() => () => setKeyboardNavigationDisabled?.(false), [setKeyboardNavigationDisabled]);

  return (
    <div
      onFocus={() => setKeyboardNavigationDisabled?.(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setKeyboardNavigationDisabled?.(false);
        }
      }}
    >
      {children}
    </div>
  );
};
