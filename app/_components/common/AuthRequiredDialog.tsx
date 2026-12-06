// 未ログイン／プロフィール未登録時にログイン・登録へのリンクを示すダイアログ
"use client";

import { Button, buttonClassName } from "./Button";
import Link from "next/link";
import { useEffect, useRef } from "react";

export type AuthPromptReason = "guest" | "noProfile";

type AuthRequiredDialogProps = {
  open: boolean;
  reason: AuthPromptReason | null;
  onClose: () => void;
};

const CONTENT: Record<
  AuthPromptReason,
  { title: string; message: string }
> = {
  guest: {
    title: "ログインが必要です",
    message: "この操作にはユーザー登録とログインが必要です。",
  },
  noProfile: {
    title: "プロフィール登録が必要です",
    message: "プロフィール登録を完了してください。",
  },
};

// open に合わせて dialog を開閉し、reason に応じた誘導リンクを出す
export function AuthRequiredDialog({
  open,
  reason,
  onClose,
}: AuthRequiredDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const content = reason ? CONTENT[reason] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (open) {
      if (!dialog.open) {
        // jsdom は showModal 未実装のため、属性フォールバックを使う
        if (typeof dialog.showModal === "function") {
          dialog.showModal();
        } else {
          dialog.setAttribute("open", "");
        }
      }
    } else if (dialog.open) {
      if (typeof dialog.close === "function") {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 m-auto w-[min(100%-2rem,24rem)] rounded-2xl border border-border bg-surface p-6 text-fg shadow-lg backdrop:bg-black/40"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (open) {
          onClose();
        }
      }}
    >
      {content ? (
        <>
          <h2 className="text-base font-semibold">{content.title}</h2>
          <p className="mt-2 text-sm whitespace-pre-wrap text-fg-muted">
            {content.message}
          </p>
          <div className="mt-6 flex flex-col gap-2">
            {reason === "guest" ? (
              <>
                <Link
                  href="/login"
                  className={buttonClassName("primary", "w-full")}
                  onClick={onClose}
                >
                  ログイン
                </Link>
                <Link
                  href="/signup"
                  className={buttonClassName("secondary", "w-full")}
                  onClick={onClose}
                >
                  ユーザー登録
                </Link>
              </>
            ) : (
              <Link
                href="/signup?step=profile"
                className={buttonClassName("primary", "w-full")}
                onClick={onClose}
              >
                登録を続ける
              </Link>
            )}
            <Button type="button" variant="ghost" className="w-full" onClick={onClose}>
              閉じる
            </Button>
          </div>
        </>
      ) : null}
    </dialog>
  );
}
