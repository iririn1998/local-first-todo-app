/** 期限日と今日の関係 */
export type DueStatus = "overdue" | "today" | "upcoming";

/**
 * 日時をローカルタイムゾーンの `YYYY-MM-DD` 形式の日付にする。
 * @param date 日時
 * @returns `YYYY-MM-DD` 形式の日付
 */
export const toDateString = (date: Date): string =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, "0"))
    .join("-");

/**
 * 今日から指定した日数だけずらした日付を返す。
 * @param days ずらす日数。負の値なら過去の日付になる
 * @returns `YYYY-MM-DD` 形式の日付
 */
export const daysFromToday = (days: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return toDateString(date);
};

/**
 * 期限日が今日より前か、今日か、今日より後かを判定する。
 * @param dueDate `YYYY-MM-DD` 形式の期限日
 * @param today `YYYY-MM-DD` 形式の今日の日付
 * @returns 期限日と今日の関係
 */
export const getDueStatus = (dueDate: string, today: string): DueStatus => {
  if (dueDate < today) return "overdue";
  if (dueDate === today) return "today";
  return "upcoming";
};

/**
 * 期限日を `12/15(火)` の形式で表示する。今日と年が違うときは年も表示する。
 * @param dueDate `YYYY-MM-DD` 形式の期限日
 * @param today `YYYY-MM-DD` 形式の今日の日付
 * @returns 表示用の文字列
 */
export const formatDueDate = (dueDate: string, today: string): string => {
  const [year, month, day] = dueDate.split("-").map(Number);
  return new Intl.DateTimeFormat("ja-JP", {
    year: dueDate.slice(0, 4) === today.slice(0, 4) ? undefined : "numeric",
    month: "numeric",
    day: "numeric",
    weekday: "short",
  }).format(new Date(year, month - 1, day));
};
