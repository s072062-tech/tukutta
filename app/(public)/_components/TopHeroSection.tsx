// トップ画面のヒーロー領域とサンプルフィードを表示するコンポーネント
"use client";

import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import type { GetPostsResponse } from "@/app/api/posts/route";
import { EmptyState } from "@/app/_components/common/EmptyState";
import { ErrorMessage } from "@/app/_components/common/ErrorMessage";
import { LoadingState } from "@/app/_components/common/LoadingState";
import { PostCard } from "@/app/_components/common/PostCard";
import type { PostCard as PostCardData } from "@/types/post";

const TOP_POST_COUNT = 3;

function HeroActions() {
  return (
    <div className="mb-4 flex flex-wrap gap-3">
      <Link
        href="/home"
        className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-accent px-7 text-base font-bold text-white transition-colors hover:bg-accent-hover"
      >
        つくったーを見てみる
      </Link>
      <Link
        href="/signup"
        className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-border bg-surface px-7 text-base font-bold text-fg transition-colors hover:border-accent hover:text-accent"
      >
        ユーザー登録
      </Link>
    </div>
  );
}

function FeedBody() {
  const [posts, setPosts] = useState<PostCardData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;
    const controller = new AbortController();

    const loadPosts = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch("/api/posts?tab=latest", { signal: controller.signal });
        if (!response.ok) {
          throw new Error("投稿を読み込めませんでした。");
        }
        const body = (await response.json()) as GetPostsResponse;
        if (!isActive) {
          return;
        }
        setPosts(body.items.slice(0, TOP_POST_COUNT));
      } catch (requestError) {
        if (!isActive || controller.signal.aborted) {
          return;
        }
        if (requestError instanceof Error) {
          setError(requestError.message);
        } else {
          setError("投稿を読み込めませんでした。");
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void loadPosts();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-3 px-5 pb-4">
        <LoadingState variant="card" />
        <LoadingState variant="card" />
        <LoadingState variant="card" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="px-5 pb-4">
        <ErrorMessage message={error} />
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="px-5 pb-4">
        <EmptyState message="まだ投稿がありません" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 px-5 pb-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

function FeedPanel() {
  return (
    <div className="overflow-hidden rounded-[18px] border border-border bg-surface shadow-[0_12px_32px_rgba(28,43,46,0.08)]">
      <div className="flex flex-wrap items-center gap-2 px-5 pb-3 pt-4">
        <h2 className="text-[15px] font-extrabold text-fg">今のつぶやき</h2>
      </div>
      <FeedBody />

      <Link
        href="/home"
        className="flex min-h-[52px] items-center justify-center gap-2 bg-accent px-4 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-accent-hover"
      >
        ホームでもっと見る
        <ChevronRight className="h-4 w-4" aria-hidden />
      </Link>
    </div>
  );
}

export function TopHeroSection() {
  return (
    <section className="px-5 py-14 sm:px-6 sm:py-16">
      <div className="mx-auto grid max-w-[1060px] items-center gap-9 lg:grid-cols-2 lg:gap-12">
        <div>
          <h1 className="mb-5 text-[28px] font-extrabold leading-[1.35] tracking-tight text-fg sm:text-[36px]">
            <span className="block whitespace-nowrap">日々のつぶやきが、</span>
            <span className="block whitespace-nowrap">プロジェクトの歩みになる。</span>
          </h1>
          <p className="mb-7 text-base leading-7 text-fg-muted">
            つくったーは、個人開発者がプロジェクトを登録して気軽に発信できるサービスです。プロジェクトの進捗や個人開発者として考えていることを、つぶやいてみましょう。興味を持ってくれる誰かに届くかもしれません。
          </p>
          <HeroActions />
          {/* <p className="flex items-start gap-1.5 text-[13px] text-fg-muted">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
            <span>ホームのつぶやきとプロジェクトは、登録しなくても見られます</span>
          </p> */}
        </div>
        <FeedPanel />
      </div>
    </section>
  );
}
