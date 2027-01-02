import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Factory Game",
  description: "A simple factory management game",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
