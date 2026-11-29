// 公開ページの共通ヘッダーコンポーネント
"use client";

import Link from "next/link";
import { clsx } from "clsx";

type PublicHeaderProps = {
  showLogin: boolean;
  showSignup: boolean;
  showHome?: boolean;
};

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-xl font-extrabold text-fg">
      <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-accent text-lg font-extrabold text-white">
        つ
      </span>
      つくったー
    </Link>
  );
}

function navButtonClassName(variant: "primary" | "outline") {
  return clsx(
    "inline-flex min-h-10 items-center justify-center rounded-full px-4 text-sm font-bold transition-colors",
    variant === "primary"
      ? "bg-accent text-white hover:bg-accent-hover"
      : "border border-border bg-surface text-fg hover:border-accent hover:text-accent",
  );
}

export function PublicHeader({ showLogin, showSignup, showHome = false }: PublicHeaderProps) {
  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-[1060px] items-center gap-4 px-5 py-3 sm:px-6">
        <Logo />
        <nav className="ml-auto flex items-center gap-2" aria-label="公開ページヘッダー">
          {showHome ? (
            <Link
              href="/home"
              className="inline-flex min-h-10 items-center px-2 text-sm font-bold text-accent"
            >
              ホームを見る
            </Link>
          ) : null}
        {showLogin ? (
            <Link href="/login" className={navButtonClassName("outline")}>
            ログイン
          </Link>
        ) : null}
        {showSignup ? (
            <Link href="/signup" className={navButtonClassName("primary")}>
            ユーザー登録
          </Link>
        ) : null}
        </nav>
      </div>
    </header>
  );
}
