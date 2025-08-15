import type { Metadata } from "next";
import "../styles/globals.css";
import { Providers } from "@/store/providers";

export const metadata: Metadata = {
  title: "Aurora",
  description: "Front-end showcase com Next.js 14 + Tailwind + Redux Toolkit + SEO",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body>
        <Providers>
          <main className="container py-6">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
