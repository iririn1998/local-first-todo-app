import { useLayoutEffect, useState } from "react";

/** {@link useDelayedPending} の表示タイミング */
export type DelayedPendingOptions = {
  /** 処理中の状態がこの時間（ミリ秒）続いたら表示する。すぐ終わる処理では表示しない */
  delay?: number;
  /** 一度表示したら、処理が終わってもこの時間（ミリ秒）は表示し続ける */
  minDuration?: number;
};

/**
 * 処理中の表示（スピナーやスケルトン）を出すかどうかを返す。
 * 短い処理で表示が一瞬だけ出たり、出てすぐ消えたりするちらつきを防ぐ。
 * View Transition の間は `useEffect` の実行が遅れ、終わった処理のタイマーが発火してしまうため、`useLayoutEffect` で管理する。
 * @param pending 処理中かどうか
 * @param options 表示タイミング
 * @returns 処理中の表示を出すなら true
 */
export const useDelayedPending = (
  pending: boolean,
  { delay = 150, minDuration = 400 }: DelayedPendingOptions = {},
): boolean => {
  const [shownAt, setShownAt] = useState<number>();

  useLayoutEffect(() => {
    if (pending && shownAt === undefined) {
      const timer = setTimeout(() => setShownAt(Date.now()), delay);
      return () => clearTimeout(timer);
    }
    if (!pending && shownAt !== undefined) {
      const timer = setTimeout(
        () => setShownAt(undefined),
        Math.max(0, shownAt + minDuration - Date.now()),
      );
      return () => clearTimeout(timer);
    }
  }, [pending, shownAt, delay, minDuration]);

  return shownAt !== undefined;
};
