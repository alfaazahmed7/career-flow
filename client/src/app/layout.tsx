import type { Metadata } from "next";
import { Geist, Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-providers";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { ToastContainer } from "react-toastify";
import { Analytics } from "@vercel/analytics/next";

const Manrole = Manrope({
  variable: "--font-maprope",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "CareerFlow",
  description:
    "Manage your job search with CareerFlow. Track applications, schedule interviews, and keep your career resources organized in one place.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${Manrole.className} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LenisProvider>{children}</LenisProvider>
          <ToastContainer />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}