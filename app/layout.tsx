import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StructuredData } from "@/components/seo/StructuredData";
import { buildOrganizationJsonLd, getHomepageShellData } from "@/lib/content";
import { buildRootMetadata } from "@/lib/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata = buildRootMetadata();

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { categories, searchIndex } = await getHomepageShellData();

  return (
    <html lang="id" suppressHydrationWarning className={`${inter.variable} ${jakarta.variable}`}>
      <head>
        <StructuredData data={buildOrganizationJsonLd()} />
      </head>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased flex flex-col pt-16">
        <ThemeProvider>
          <Navbar categories={categories} searchIndex={searchIndex} />
          <main className="flex-grow">
            {children}
          </main>
          <Footer categories={categories} />
        </ThemeProvider>
      </body>
    </html>
  );
}
