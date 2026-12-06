// 操作直前の認証誘導ダイアログをアプリ全体で1つ共有する Provider
"use client";

import {
  AuthRequiredDialog,
  type AuthPromptReason,
} from "./AuthRequiredDialog";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type AuthPromptContextValue = {
  promptAuth: (reason: AuthPromptReason) => void;
};

const AuthPromptContext = createContext<AuthPromptContextValue | null>(null);

type AuthPromptProviderProps = {
  children: ReactNode;
};

// promptAuth でダイアログを開き、閉じるまで reason を保持する
export function AuthPromptProvider({ children }: AuthPromptProviderProps) {
  const [reason, setReason] = useState<AuthPromptReason | null>(null);

  const promptAuth = useCallback((next: AuthPromptReason) => {
    setReason(next);
  }, []);

  const onClose = useCallback(() => {
    setReason(null);
  }, []);

  const value = useMemo(() => ({ promptAuth }), [promptAuth]);

  return (
    <AuthPromptContext.Provider value={value}>
      {children}
      <AuthRequiredDialog open={reason !== null} reason={reason} onClose={onClose} />
    </AuthPromptContext.Provider>
  );
}

// 認証誘導ダイアログを開く。Provider 外では no-op ではなく明示エラーにする
export function useAuthPrompt() {
  const context = useContext(AuthPromptContext);
  if (!context) {
    throw new Error("useAuthPrompt must be used within AuthPromptProvider");
  }
  return context;
}
