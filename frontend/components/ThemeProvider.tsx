"use client";

import { ThemeProvider as NextThemeProvider } from "next-themes";

// Destructures the variable children from the props object
// Ensures children has a type of React.ReactNode
export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Passes theme related info to child elements (pages)
    <NextThemeProvider
      attribute="data-theme"
      defaultTheme="light"
      enableSystem={false}
    >
      {children}
    </NextThemeProvider>
  );
}
