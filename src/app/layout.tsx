import "./globals.css";
import type { Metadata } from "next";
import { Layout } from "@/components/Layout";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: "VantaDrata SMB - Compliance e Segurança",
  description:
    "Automatize verificações de segurança e LGPD para pequenas e médias empresas."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="font-sans antialiased">
        <div className="min-h-screen bg-slate-950 text-slate-50">
          <div className="pointer-events-none fixed inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#0f172a,_#020617)]" />
            <div className="absolute left-1/2 top-[-8rem] h-72 w-72 -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />
          </div>
          <Layout>{children}</Layout>
        </div>
      </body>
    </html>
  );
}

