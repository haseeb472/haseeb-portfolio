import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, Sora } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HasseebBaig",
  description: "A premium interactive portfolio demonstrating creative frontend development, modern UI/UX design, custom GSAP animations, and Next.js performance optimizations.",
  keywords: [
    "Creative Developer",
    "Frontend Engineer",
    "GSAP Animations",
    "Next.js Developer",
    "Awwwards Portfolio",
    "React Specialist",
    "TypeScript Developer",
  ],
  authors: [{ name: "Hasseeb Baig" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${sora.variable} h-full scroll-smooth dark`}
      style={{ colorScheme: "dark" }}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-background text-text min-h-full selection:bg-primary/20">
        <Providers>
          <div className="noise-overlay" />
          {children}
        </Providers>
      </body>
    </html>
  );
}

