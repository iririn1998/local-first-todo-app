/**
 * スキーマのマイグレーション。
 * 要素の位置がスキーマのバージョン（`PRAGMA user_version`）に対応するため、
 * 変更は末尾への追加で行い、適用済みの要素は書き換えない。
 *
 * `todos` テーブルの列:
 * - `id`: UUID
 * - `title`: タイトル。空白だけの文字列は不可
 * - `description`: 説明（メモ）
 * - `completed`: 完了なら 1、未完了なら 0
 * - `priority`: 優先度。`high`・`medium`・`low` のいずれか
 * - `due_date`: 期限日（`YYYY-MM-DD`）。期限なしなら NULL
 * - `position`: 並び順。昇順に表示する
 * - `created_at`・`updated_at`: 作成日時・更新日時（ISO 8601 形式の UTC。例: `2026-12-10T09:30:00.000Z`）
 */
export const migrations: readonly string[] = [
  `
  CREATE TABLE todos (
    id TEXT PRIMARY KEY NOT NULL,
    title TEXT NOT NULL CHECK (length(trim(title)) > 0),
    description TEXT NOT NULL DEFAULT '',
    completed INTEGER NOT NULL DEFAULT 0 CHECK (completed IN (0, 1)),
    priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('high', 'medium', 'low')),
    due_date TEXT CHECK (due_date IS NULL OR date(due_date) IS due_date),
    position INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
    updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  ) STRICT;

  CREATE INDEX todos_position_idx ON todos (position);
  `,
];
