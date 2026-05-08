import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Poppins } from "next/font/google";



export const metadata: Metadata = {
  title: 'JM Roofing | Professional Roofing Services in Los Angeles',
  description: 'Professional roofing services in LA. Reliable, expert repairs, shingle installations, and 24/7 emergency support. Contact JM Roofing today for a free estimate.',
  keywords: ["Roofing, LA Roof Repair, JM Roofing, Roof Replacement, Emergency Roofing, Los Angeles"],
  openGraph: {
    "title": "JM Roofing | Professional Roofing Services in Los Angeles",
    "description": "Professional roofing services in LA. Reliable, expert repairs, shingle installations, and 24/7 emergency support.",
    "siteName": "JM Roofing",
    "type": "website"
  },
};

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${poppins.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
