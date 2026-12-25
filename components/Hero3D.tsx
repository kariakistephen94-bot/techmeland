"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Stage } from "@/lib/stage3d";
import { TextLink } from "./Button";
import Icon from "./Icon";

type Item = { slug: string; name: string; icon: string };

/**
 * The 3D show at the top of the homepage. A picture of the first frame is on screen at once; the 3D engine loads after
 * the page has, then takes over in the same position. Without WebGL, or with data saving on, the picture simply stays.
 */
export default function Hero3D({ items }: { items: Item[] }) {
  const canvas = useRef<HTMLCanvasElement>(null), stage = useRef<Stage | null>(null);
  const [active, setActive] = useState(0);
  const [turning, setTurning] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let gone = false, timer: ReturnType<typeof setTimeout> | undefined;
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const start = async () => {
      try {
        const { createStage } = await import("@/lib/stage3d");
        if (gone || !canvas.current) return;
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        stage.current = createStage(canvas.current, items[0].slug);
        stage.current.turning(!still);
        setTurning(!still);
        setReady(true);
      } catch (err) {
        console.warn("3D is not available in this browser", err);
      }
    };
    const soon = () => { timer = setTimeout(start, 200); };
    if (document.readyState === "complete") soon();
    else window.addEventListener("load", soon, { once: true });
    return () => { gone = true; clearTimeout(timer); window.removeEventListener("load", soon); stage.current?.destroy(); stage.current = null; };
  }, [items]);

  const item = items[active];
  return (
    <div className={`hero3d${ready ? " is-ready" : ""}`}>
      <div className="hero3d__stage">
        <Image src={`/images/3d/${items[0].slug}.webp`} alt="" fill sizes="(max-width: 960px) 92vw, 680px" preload loading="eager" fetchPriority="high" />
        <canvas ref={canvas} role="img" aria-label={`3D illustration of: ${item.name}. Drag to turn it.`} />
      </div>
      <div className="hero3d__bar">
        {ready && (
          <div className="hero3d__pick">
            {items.map((p, i) => (
              <button key={p.slug} type="button" className="iconbtn" aria-label={`Show ${p.name}`} title={p.name} aria-pressed={i === active} onClick={() => { setActive(i); stage.current?.show(p.slug); }}><Icon name={p.icon} size={24} /></button>
            ))}
            <button type="button" className="iconbtn hero3d__pause" aria-label={turning ? "Stop turning" : "Start turning"} onClick={() => { stage.current?.turning(!turning); setTurning(!turning); }}><Icon name={turning ? "pause" : "play"} /></button>
          </div>
        )}
        <TextLink href={`/products/${item.slug}`}>{item.name}</TextLink>
      </div>
    </div>
  );
}
