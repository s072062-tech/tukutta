// トップ画面の最終CTAセクション
"use client";

import Link from "next/link";

export function TopFinalCtaSection() {
  return (
    <section className="px-5 py-[52px] text-center sm:px-6 sm:py-[72px]">
      <div className="mx-auto max-w-[1060px]">
        <h2 className="mx-auto max-w-[680px] text-2xl font-extrabold leading-[1.45] text-fg sm:text-[30px]">
          アプリでも、ゲームでも。
          <br />
          作っているものがあるなら、まずは登録してみよう。
        </h2>
        <p className="mx-auto mt-3 max-w-[680px] text-base text-fg-muted">
          まだ作りかけで大丈夫です。今日の進捗から、発信を始められます。
        </p>
        <div className="mt-7">
          <Link
            href="/signup"
            className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-accent px-7 text-base font-bold text-white transition-colors hover:bg-accent-hover"
          >
            ユーザー登録して始める
          </Link>
        </div>
        <span className="mt-[18px] block">
          <Link
            href="/home"
            className="inline-flex min-h-10 items-center px-2 text-[15px] font-bold text-accent underline underline-offset-4"
          >
            登録せずに、ホームを見てみる
          </Link>
        </span>
      </div>
    </section>
  );
}
