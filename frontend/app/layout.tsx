import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Text Summarizer",
  description: "AI Powered Text Summary Web App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              const savedTheme = localStorage.getItem("theme");

              if (savedTheme === "dark") {
                document.documentElement.dataset.theme = "dark";
              }
            `,
          }}
        />
      </head>

      <body className="min-h-screen">{children}</body>
    </html>
  );
}
