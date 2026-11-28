"use client";

import Link from "next/link";
import { useState } from "react";
import { environments, getCategory } from "@/lib/data";
import Icon from "./Icon";
import SmartImage from "./SmartImage";

/** Tabbed showcase of the healthcare environments Techmeland serves. */
export default function Solutions() {
  const [active, setActive] = useState(0);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + environments.length) % environments.length;
    setActive(next);
    document.getElementById(`sol-tab-${next}`)?.focus();
  };

  return (
    <div className="solutions">
      <div className="solutions__tabs" role="tablist" aria-label="Healthcare environments" aria-orientation="vertical" onKeyDown={onKeyDown}>
        {environments.map((env, i) => (
          <button
            key={env.key}
            id={`sol-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-controls={`sol-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            className={active === i ? "is-active" : ""}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
          >
            <span className="solutions__num">{String(i + 1).padStart(2, "0")}</span>
            <span className="solutions__name">{env.name}</span>
            <Icon name="arrow" size={18} />
          </button>
        ))}
      </div>

      <div className="solutions__stage">
        {environments.map((env, i) => (
          <div
            key={env.key}
            id={`sol-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`sol-tab-${i}`}
            className={`solutions__panel${active === i ? " is-active" : ""}`}
            hidden={active !== i}
          >
            <div className="solutions__image">
              <SmartImage id={env.image} alt={env.imageAlt} sizes="(max-width: 900px) 92vw, 52vw" />
            </div>
            <div className="solutions__copy">
              <h3>{env.headline}</h3>
              <p>{env.description}</p>
              <ul>
                {env.categories.map((slug) => (
                  <li key={slug}>
                    <Link href={`/products?category=${slug}`}>{getCategory(slug)?.short}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
