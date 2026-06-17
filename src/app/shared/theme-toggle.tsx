"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";

import { Button } from "./ui";

export function ThemeToggle() {
  const [dark, setDark] = React.useState(false);

  React.useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  }

  return (
    <Button variant="outline" size="sm" onClick={toggle} aria-pressed={dark}>
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
      {dark ? "라이트 모드" : "다크 모드"}
    </Button>
  );
}
