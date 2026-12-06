import type { Metadata } from "next";
import NavBar from "../components/layout/NavBar";
import HelpButton from "../components/layout/HelpButton";
import RouteScrollNavigation from "../components/layout/RouteScrollNavigation";
import { LanguageProvider } from "../components/LanguageProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Portfolio de Suzanne Kamara",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <LanguageProvider>
          <div className="fixed left-[clamp(8px,2.4vw,34px)] top-1/2 z-50 -translate-y-1/2 max-md:left-1/2 max-md:top-auto max-md:bottom-4 max-md:-translate-x-1/2 max-md:translate-y-0">
            <NavBar />
          </div>
          <RouteScrollNavigation />
          <HelpButton />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}