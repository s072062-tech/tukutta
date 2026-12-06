// 操作の直前にログイン状態を確認し、未ログインなら認証誘導ダイアログを出すフック
"use client";

import { useAuthPrompt } from "@/app/_components/common/AuthPromptProvider";
import { useAuth } from "@/app/_hooks/useAuth";

export function useLoginGuard() {
  const { status } = useAuth();
  const { promptAuth } = useAuthPrompt();

  // 未ログインやプロフィール未登録ならダイアログを出し、操作を続行するか判定
  const ensureLoggedIn = () => {
    if (status === "guest") {
      promptAuth("guest");
      return false;
    }
    if (status === "noProfile") {
      promptAuth("noProfile");
      return false;
    }
    return status === "ready";
  };

  return { ensureLoggedIn };
}
