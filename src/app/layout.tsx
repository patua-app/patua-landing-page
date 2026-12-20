import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Patuá | Saúde, histórico e conexões responsáveis para cães e gatos",
  description:
    "Organize prontuário, vacinas, adoção, venda regularizada e cruzamento responsável em um só lugar. Operação comercial inicial em São Paulo capital.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-stone-50 text-stone-900 antialiased">
        {children}
      </body>
    </html>
  );
}
