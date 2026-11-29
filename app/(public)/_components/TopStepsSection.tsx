// トップ画面の「始め方」ステップセクション
"use client";

const STEP_CARDS = [
  {
    step: "STEP 1",
    title: "まずはホームを見てみる",
    body: "登録なしで、みんなのつぶやきとプロジェクトをそのまま見られます。どんな雰囲気か、まずのぞいてみてください。",
  },
  {
    step: "STEP 2",
    title: "登録してプロジェクトを作る",
    body: "ユーザー登録をしたら、今作っているものをプロジェクトとして登録します。タスクを分けておくと進捗が見えやすくなります。",
  },
  {
    step: "STEP 3",
    title: "進捗をつぶやく",
    body: "今日進んだ分を一言つぶやくだけ。タスクの完了と連動させれば、プロジェクトの進み具合も自動で伝わります。",
  },
];

export function TopStepsSection() {
  return (
    <section className="border-y border-border bg-surface px-5 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[1060px]">
        <h2 className="text-[23px] font-extrabold leading-tight text-fg sm:text-[28px]">始め方</h2>
        <p className="mt-3 max-w-[640px] text-base text-fg-muted">
          まずは眺めるところから。作っているものがある人は、そのまま発信を始められます。
        </p>

        <div className="mt-9 grid gap-5 lg:grid-cols-3">
          {STEP_CARDS.map((card) => (
            <article key={card.step} className="rounded-[14px] border border-border bg-surface px-6 py-7">
              <span className="mb-3.5 inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-extrabold tracking-[0.08em] text-accent-fg">
                {card.step}
              </span>
              <h3 className="text-[17px] font-extrabold text-fg">{card.title}</h3>
              <p className="mt-2 text-sm leading-6 text-fg-muted">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
