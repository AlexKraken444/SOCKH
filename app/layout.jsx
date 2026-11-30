import { SiteFooter, SiteHeader } from "@/components/site";
import "./globals.css";

export const metadata = {
  title: { default: "СОКШ · Официальный портал", template: "%s · СОКШ" },
  description: "Официальный портал Союза Объединённых Классов Школы. Конституция и государственная символика.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <a href="#main" className="skip-link">Перейти к содержанию</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
