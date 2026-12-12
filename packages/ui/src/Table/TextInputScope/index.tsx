import { type ReactNode, use, useEffect, useRef } from "react";
import { TableStateContext as AriaTableStateContext } from "react-aria-components";

type TextInputScopeProps = {
  /** セルの内容 */
  children: ReactNode;
};

/** フォーカスが中にある間、表のキーボード操作を止め、矢印キーや Tab キーを中の入力欄に任せる */
export const TextInputScope = ({ children }: TextInputScopeProps) => {
  const setKeyboardNavigationDisabled = use(AriaTableStateContext)?.setKeyboardNavigationDisabled;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current?.contains(document.activeElement)) setKeyboardNavigationDisabled?.(true);
    return () => setKeyboardNavigationDisabled?.(false);
  }, [setKeyboardNavigationDisabled]);

  return (
    <div
      ref={ref}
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
