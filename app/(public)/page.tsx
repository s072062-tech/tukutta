// トップ (/)
"use client";

import { LoadingState } from "@/app/_components/common/LoadingState";
import { useGuestOnly } from "./_hooks/useGuestOnly";
import { TopBrowseSection } from "./_components/TopBrowseSection";
import { TopFinalCtaSection } from "./_components/TopFinalCtaSection";
import { TopFooterNav } from "./_components/TopFooterNav";
import { TopHeroSection } from "./_components/TopHeroSection";
import { TopMakersSection } from "./_components/TopMakersSection";
import { TopStepsSection } from "./_components/TopStepsSection";

export default function TopPage() {
  // ログイン済みユーザーはフックで/homeに遷移させる
  const { status } = useGuestOnly();

  // loading, ready 状態の場合はローディングコンポーネント表示
  if (status === "loading" || status === "ready") {
    return <LoadingState variant="page" />;
  }

  return (
    <>
      <TopHeroSection />
      <TopBrowseSection />
      <TopMakersSection />
      <TopStepsSection />
      <TopFinalCtaSection />
      <TopFooterNav />
    </>
  );
}
