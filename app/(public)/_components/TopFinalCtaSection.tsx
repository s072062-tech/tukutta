// トップ画面の最終CTAセクション
"use client";

import Link from "next/link";

export function TopFinalCtaSection() {
  return (
    <section className="px-5 py-[52px] text-center sm:px-6 sm:py-[72px]">
      <div className="mx-auto max-w-[1060px]">
        <h2 className="mx-auto max-w-[680px] text-2xl font-extrabold leading-[1.45] text-fg sm:text-[30px]">
          作りたいものがあるなら、
          <br />
          まずは登録してみよう。
        </h2>
        <p className="mx-auto mt-3 max-w-[680px] text-base text-fg-muted">
          まだ作っていなくても大丈夫。プロジェクトを登録して、つぶやくことから始めてみよう。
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
            つくったーを見てみる
          </Link>
        </span>
      </div>
    </section>
  );
}
