import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { WellnessProvider } from "@/hooks/use-wellness-store";
import { Sidebar } from "@/components/ui/sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AspirantMind - AI Student Wellness Tracker",
  description: "Empathetic AI emotional analysis, stress pattern tracking, and wellness coaching for students preparing for JEE, NEET, UPSC, GATE, CAT, and CUET.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <WellnessProvider>
          <div className="flex flex-col md:flex-row min-h-screen w-full overflow-x-hidden">
            <Sidebar />
            <main className="flex-1 md:pl-64 pb-24 md:pb-0 min-h-screen flex flex-col">
              <div className="flex-1 p-4 md:p-8 max-w-6xl mx-auto w-full animate-slide-up">
                {children}
              </div>
            </main>
          </div>
        </WellnessProvider>
      </body>
    </html>
  );
}
