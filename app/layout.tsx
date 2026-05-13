import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/contexts/AppContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rodrigo Faxina | Analista de Qualidade",
  description:
    "Portfólio profissional de Rodrigo Faxina — Analista de Qualidade especializado em automação de processos com Python, sistemas web e análise de dados na indústria automotiva.",
  keywords: [
    "Rodrigo Faxina",
    "Analista de Qualidade",
    "Automação",
    "Python",
    "Flask",
    "Power BI",
    "Lean Six Sigma",
    "Indústria Automotiva",
  ],
  authors: [{ name: "Rodrigo Faxina" }],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Rodrigo Faxina | Analista de Qualidade",
    description:
      "Portfólio profissional — Qualidade, Dados, Automação e Desenvolvimento de Sistemas",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Anti-flash script: apply saved theme before first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                try {
                  var t = localStorage.getItem('theme');
                  if (t === 'light' || t === 'dark') {
                    document.documentElement.setAttribute('data-theme', t);
                  }
                } catch(e){}
              })();
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans bg-background text-text-primary antialiased`}>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
