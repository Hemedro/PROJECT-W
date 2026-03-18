import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { buildMetadata, buildOrganizationSchema } from "@project-w/lib";
import { SiteFooter, SiteHeader } from "@project-w/ui";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = buildMetadata({
  title: "Project W | Premium Web Development Agency",
  description:
    "Project W creates premium, cinematic web experiences for ambitious brands that need enterprise-grade execution and refined digital presence."
});

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organizationSchema = buildOrganizationSchema();

  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
