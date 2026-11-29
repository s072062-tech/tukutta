// トップ画面の「登録しなくても見られる」説明セクション
"use client";

import { CircleAlert } from "lucide-react";

const BROWSE_ITEMS = [
  {
    title: "みんなのつぶやきを見る",
    body: "ホームのタイムラインには、個人開発者たちの今日の進捗がそのまま流れています。気になる投稿はその場で開いて読めます。",
  },
  {
    title: "プロジェクトを探す",
    body: "アプリ、ゲーム、ツールなど、作られているプロジェクトを一覧で眺められます。ハッシュタグから興味のあるジャンルをたどることもできます。",
  },
  {
    title: "進み具合が分かる",
    body: "プロジェクトにはタスクと進捗が紐づいているので、「どこまで進んでいるか」「最近動いているか」がひと目で分かります。",
  },
];

export function TopBrowseSection() {
  return (
    <section className="border-y border-border bg-surface px-5 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[1060px]">
        <h2 className="text-[23px] font-extrabold leading-tight text-fg sm:text-[28px]">
          登録しなくても、まずは見られます
        </h2>
        <p className="mt-3 max-w-[640px] text-base text-fg-muted">
          どんな人が、どんなものを作っているのか。ホームを開けば、そのまま流れています。
        </p>

        <div className="mt-9 grid gap-5 lg:grid-cols-3">
          {BROWSE_ITEMS.map((item) => (
            <article key={item.title} className="border-t-[3px] border-accent pt-4">
              <h3 className="text-[17px] font-extrabold text-fg">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-fg-muted">{item.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-2.5 rounded-[14px] bg-accent-soft px-5 py-4 text-sm leading-6 text-accent-fg">
          <CircleAlert className="mt-0.5 h-[18px] w-[18px] shrink-0" aria-hidden />
          <p>スタンプやコメントで反応したり、自分の進捗を発信したりするにはユーザー登録が必要です。</p>
        </div>
      </div>
    </section>
  );
}
