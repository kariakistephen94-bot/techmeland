"use client";

import Icon from "./Icon";

/** Dark is the default. The choice is remembered on the visitor's device. */
export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const light = root.dataset.theme !== "light";
    if (light) root.dataset.theme = "light";
    else delete root.dataset.theme;
    try {
      localStorage.setItem("theme", light ? "light" : "dark");
    } catch {
      // Private browsing can block storage; the switch still works for this page.
    }
  };
  return (
    <button type="button" className="iconbtn themebtn" onClick={toggle} aria-label="Switch between light and dark theme" title="Light or dark">
      <Icon name="sun" />
      <Icon name="moon" />
    </button>
  );
}
