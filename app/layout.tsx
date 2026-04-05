import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import "@/app/globals.css";
import { siteDescription, siteName } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: `${siteName} | Fast PDF and Word Tools`,
    template: `%s | ${siteName}`
  },
  description: siteDescription,
  applicationName: siteName
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="site-shell noise">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
