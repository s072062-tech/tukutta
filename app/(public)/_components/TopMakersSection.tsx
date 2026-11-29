// トップ画面の「作っている人へ」説明セクション
"use client";

import { MessageCircle, TrendingUp, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type MakerCard = {
  icon: LucideIcon;
  title: string;
  body: string;
};

const MAKER_CARDS: MakerCard[] = [
  {
    icon: MessageCircle,
    title: "気軽につぶやける",
    body: "ブログ記事のような立派な報告はいりません。タスクをひとつ終えたら、そのまま一言つぶやくだけで進捗の発信になります。",
  },
  {
    icon: TrendingUp,
    title: "作ることが続く",
    body: "つぶやいた進捗はプロジェクトの記録として積み重なります。スタンプやコメントの反応が、次の「今日も少し進めよう」につながります。",
  },
  {
    icon: Users,
    title: "同じ作り手と出会える",
    body: "作っている人同士が集まる場所だから、フォローし合ったり、互いのプロジェクトをお気に入りにしたりして、ゆるくつながれます。",
  },
];

export function TopMakersSection() {
  return (
    <section className="px-5 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[1060px]">
        <h2 className="text-[23px] font-extrabold leading-tight text-fg sm:text-[28px]">
          何か作っているものがある人へ
        </h2>
        <p className="mt-3 max-w-[640px] text-base text-fg-muted">
          アプリでも、ゲームでも、作りかけのままで大丈夫です。つくったーは「発表の場」ではなく「進捗をつぶやく場」です。
        </p>

        <div className="mt-9 grid gap-5 lg:grid-cols-3">
          {MAKER_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.title} className="rounded-[14px] border border-border bg-surface px-6 py-7">
                <div className="mb-4 grid h-[46px] w-[46px] place-items-center rounded-xl bg-accent-soft text-accent">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="text-[17px] font-extrabold text-fg">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-fg-muted">{card.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
