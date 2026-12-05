// トップ画面の表示とガード状態を確認するテスト
import { renderWithProviders } from "@/test/renderWithProviders";
import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mockUseGuestOnly = vi.fn();

vi.mock("./_hooks/useGuestOnly", () => ({
  useGuestOnly: () => mockUseGuestOnly(),
}));

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    className,
  }: {
    children: React.ReactNode;
    href: string;
    className?: string;
  }) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

import TopPage from "./page";

describe("TopPage", () => {
  it("guest のときトップ画面の主要要素を表示する", () => {
    mockUseGuestOnly.mockReturnValue({ status: "guest" });
    renderWithProviders(<TopPage />);

    expect(
      screen.getByRole("heading", { name: "日々のつぶやきが、プロジェクトの歩みになる。" }),
    ).toBeInTheDocument();
    const homePreviewLinks = screen.getAllByRole("link", { name: "つくったーを見てみる" });
    expect(homePreviewLinks.length).toBeGreaterThan(0);
    for (const link of homePreviewLinks) {
      expect(link).toHaveAttribute("href", "/home");
    }
    expect(screen.getByRole("link", { name: "ユーザー登録して始める" })).toHaveAttribute(
      "href",
      "/signup",
    );
  });

  it("loading のときローディングのみ表示する", () => {
    mockUseGuestOnly.mockReturnValue({ status: "loading" });
    renderWithProviders(<TopPage />);

    expect(screen.getByLabelText("読み込み中")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "始め方" })).not.toBeInTheDocument();
  });

  it("ready のときローディング表示でリダイレクト待ちにする", () => {
    mockUseGuestOnly.mockReturnValue({ status: "ready" });
    renderWithProviders(<TopPage />);

    expect(screen.getByLabelText("読み込み中")).toBeInTheDocument();
  });
});
