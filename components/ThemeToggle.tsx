"use client";

import Icon from "./Icon";

/** Light is the default. The choice is remembered on the visitor's device. */
export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const dark = root.dataset.theme !== "dark";
    if (dark) root.dataset.theme = "dark";
    else delete root.dataset.theme;
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Private browsing can block storage; the switch still works for this page.
    }
  };
  return (
    <button type="button" className="iconbtn themebtn" onClick={toggle} aria-label="Switch between light and dark theme" title="Light or dark">
      <Icon name="moon" />
      <Icon name="sun" />
    </button>
  );
}
