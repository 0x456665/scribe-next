import type { Metadata } from "next";
import "./globals.css";
import { Hanken_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import ReduxProvider from "@/components/providers/ReduxProvider";

const hanken_grotesk = Hanken_Grotesk({
  weight: "500",
  fallback: ["system-ui"],
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "AI scribe",
  description: "converts text to notes",
  keywords: ["AI", "text", "notes", "transcription", "AI-text-to-notes"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${hanken_grotesk.className}  antialiased`}>
        <ReduxProvider>
          {children}
          <Toaster richColors={true} position="bottom-right" />
        </ReduxProvider>
      </body>
    </html>
  );
}
