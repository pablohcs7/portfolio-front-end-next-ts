import type { Metadata } from "next";
import { Providers } from "./providers";
import "./global.css";

const title = "Pablo Henrique | Desenvolvimento web, mobile e backend";
const description = "Sou Pablo Henrique. Construo produtos web e mobile, integro APIs e cuido do que já está em produção. Conheça meu trabalho e vamos conversar.";

export const metadata: Metadata = {
  metadataBase: new URL("https://pablohc.com.br"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Pablo Henrique",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/og-portfolio.png", width: 1200, height: 630, alt: "Portfólio de Pablo Henrique: desenvolvimento web, mobile e backend" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-portfolio.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body><Providers>{children}</Providers></body></html>;
}
