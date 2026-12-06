"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Waits until the component is mounted in the browser end
  useEffect(() => {
    setMounted(true);
  }, []);

  // Returns null if not mounted
  if (!mounted) {
    return null;
  }

  // Sets isDark to true when them is equal to and only equal to "dark"
  const isDark = theme === "dark";

  return (
    <button type="button" onClick={() => setTheme(isDark ? "light" : "dark")}>
      {isDark ? "SUN" : "MOON"}
    </button>
  );
};

export default ThemeToggle;
