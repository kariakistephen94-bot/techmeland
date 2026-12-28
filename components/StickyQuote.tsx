"use client";

import { useEffect, useState } from "react";

/** Phones and tablets: keeps the price button in reach between the first button and the form. */
export default function StickyQuote({ name, label }: { name: string; label: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const button = document.querySelector(".pdp .actions"), form = document.getElementById("enquiry");
    if (!button || !form) return;
    const update = () => setShow(button.getBoundingClientRect().bottom < 64 && form.getBoundingClientRect().top > window.innerHeight * 0.8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className={`stickyquote${show ? " is-shown" : ""}`} inert={!show}>
      <strong>{name}</strong>
      <a href="#enquiry" className="btn btn--primary">{label}</a>
    </div>
  );
}
