// トップ画面専用のフッター導線
"use client";

import Link from "next/link";

export function TopFooterNav() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-[1060px] flex-wrap items-center gap-4 px-5 py-5 sm:px-6">
        <span className="flex items-center gap-2 text-base font-extrabold text-fg">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent text-sm font-extrabold text-white">
            つ
          </span>
          つくったー
        </span>
        <nav className="ml-auto flex flex-wrap items-center gap-1 text-sm text-fg-muted" aria-label="フッター">
          <Link href="/home" className="inline-flex min-h-10 items-center px-1.5 hover:text-accent">
            ホーム
          </Link>
          <span aria-hidden className="text-border">
            ・
          </span>
          <Link href="/login" className="inline-flex min-h-10 items-center px-1.5 hover:text-accent">
            ログイン
          </Link>
          <span aria-hidden className="text-border">
            ・
          </span>
          <Link href="/signup" className="inline-flex min-h-10 items-center px-1.5 hover:text-accent">
            ユーザー登録
          </Link>
        </nav>
      </div>
    </footer>
  );
}
