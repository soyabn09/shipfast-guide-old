import { Bricolage_Grotesque } from "next/font/google";
import PlausibleProvider from "next-plausible";
import { getSEOTags } from "@/libs/seo";
import ClientLayout from "@/components/LayoutClient";
import config from "@/config";
import "@/styles/globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";

const font = Bricolage_Grotesque({ subsets: ["latin"] });

export const viewport = {
  themeColor: config.colors.main,
  width: "device-width",
  initialScale: 1,
};

export const metadata = getSEOTags();

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme={config.colors.theme} className={font.className}>
      <head>
        <PlausibleProvider
          domain={config.domainName}
          revenue
          trackOutboundLinks
          trackFileDownloads
          taggedEvents
          enabled
          scriptProps={{
            src: "https://tesco.soyabnandhla.me/js/scripts.js",
            defer: true,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <ClientLayout>{children}</ClientLayout>
        <SpeedInsights />
      </body>
    </html>
  );
}
