import { BookOpenTextIcon, Moon, Sun } from "lucide-react";
import * as React from "react";
import { Button } from "./ui/button";

export function ModeToggle() {
  const [theme, setThemeState] = React.useState<
    "theme-light" | "dark" | "theme-paper" | "system"
  >("system");

  React.useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark");
    const isPaperMode =
      document.documentElement.classList.contains("theme-paper");

    setThemeState(
      isDarkMode ? "dark" : isPaperMode ? "theme-paper" : "theme-light",
    );
  }, []);

  React.useEffect(() => {
    const isDark =
      theme === "dark" ||
      (theme === "system" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    const isPaper = theme === "theme-paper";

    localStorage.theme = isDark ? "dark" : isPaper ? "theme-paper" : "light";

    document.documentElement.classList[isDark ? "add" : "remove"]("dark");
    document.documentElement.classList[isPaper ? "add" : "remove"](
      "theme-paper",
    );

    document.documentElement.dataset.theme = theme;

    window.dispatchEvent(new CustomEvent("theme-change"));
  }, [theme]);

  const toggleTheme = () => {
    setThemeState((prevTheme) => {
      if (prevTheme === "theme-light") return "theme-paper";
      if (prevTheme === "theme-paper") return "dark";
      return "theme-light";
    });
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-8"
      onClick={toggleTheme}
    >
      <Sun className="scale-100 rotate-0 transition-all dark:scale-0 paper:scale-0 dark:-rotate-90" />
      <Moon className="absolute scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
      <BookOpenTextIcon className="absolute scale-0 rotate-90 transition-all paper:scale-100 paper:rotate-0" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
