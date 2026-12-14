"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { SITE_CONFIG, type LocaleDictionary, type SheetId } from "@/data/site";
import { ScrambleText } from "./ScrambleText";

interface PersonalPassProps {
  dict: LocaleDictionary;
  isHoloMode: boolean;
  kickSignal: number;
  onOpenProjects: (sheet: SheetId) => void;
}

const BARCODE_PATTERN = [
  3, 2, 1, 2, 4, 1, 2, 1, 3, 2, 2, 1, 4, 2, 1, 3, 1, 2, 2, 4, 1, 2, 3, 1, 2, 1,
  4, 2, 1, 3, 2, 1, 3, 2, 2, 1, 4, 1, 2, 2, 3, 1, 2, 3,
];

export function PersonalPass({
  dict,
  isHoloMode,
  kickSignal,
  onOpenProjects,
}: PersonalPassProps) {
  const lanyardRef = useRef<HTMLDivElement | null>(null);
  const passCardRef = useRef<HTMLDivElement | null>(null);
  const holoStageRef = useRef<HTMLDivElement | null>(null);
  const barcodeRef = useRef<SVGSVGElement | null>(null);
  const velocityRef = useRef(0.42);
  const [maskUrl, setMaskUrl] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const barcodeBars = useMemo(() => {
    let x = 0;
    const rects: { x: number; width: number }[] = [];
    BARCODE_PATTERN.forEach((w, i) => {
      if (i % 2 === 0) {
        rects.push({ x, width: Number((w * 2.2).toFixed(1)) });
      }
      x += w * 3.1;
    });
    return rects;
  }, []);

  // Trigger subtle pendulum kick when tabs switch
  useEffect(() => {
    if (kickSignal > 0) {
      velocityRef.current += 0.9;
    }
  }, [kickSignal]);

  // Compute pixel-accurate Differential Holographic Spot-Foil Mask
  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (cancelled) return;
      const w = 248;
      const h = 298;
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      const ir = img.width / img.height;
      const cr = w / h;
      let dw: number, dh: number, dx: number, dy: number;
      if (ir > cr) {
        dh = h;
        dw = h * ir;
        dx = (w - dw) * 0.5;
        dy = 0;
      } else {
        dw = w;
        dh = w / ir;
        dx = 0;
        dy = (h - dh) * 0.2;
      }
      ctx.drawImage(img, dx, dy, dw, dh);

      const src = ctx.getImageData(0, 0, w, h);
      const d = src.data;
      const lumMap = new Float32Array(w * h);
      for (let p = 0; p < w * h; p++) {
        const i = p * 4;
        lumMap[p] = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
      }

      const out = ctx.createImageData(w, h);
      const od = out.data;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const p = y * w + x;
          const i = p * 4;
          const r = d[i] / 255;
          const g = d[i + 1] / 255;
          const b = d[i + 2] / 255;
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const sat = max > 0.001 ? (max - min) / max : 0;
          const lum = lumMap[p];

          const gx =
            x > 0 && x < w - 1 ? Math.abs(lumMap[p + 1] - lumMap[p - 1]) : 0;
          const gy =
            y > 0 && y < h - 1 ? Math.abs(lumMap[p + w] - lumMap[p - w]) : 0;
          const edge = Math.min(1, (gx + gy) * 2.6);

          // Protect pale warm skin tones while spotlighting crimson starlight/ribbon/silver edges
          const isSkin =
            r > 0.72 && g > 0.56 && b > 0.52 && r - b < 0.28 && sat < 0.34;
          const crimsonScore =
            Math.max(0, (r - Math.max(g, b) * 0.92) * 2.4) *
            (sat > 0.22 ? 1 : 0.35);
          const metallicScore =
            edge * (lum > 0.28 && lum < 0.88 ? 0.95 : 0.45);

          let alpha = 0.08 + crimsonScore * 0.95 + metallicScore * 0.55;
          if (isSkin) alpha *= 0.14;
          alpha = Math.max(0.05, Math.min(1, alpha));

          od[i] = 255;
          od[i + 1] = 255;
          od[i + 2] = 255;
          od[i + 3] = Math.round(alpha * 255);
        }
      }

      ctx.putImageData(out, 0, 0);
      setMaskUrl(`url("${canvas.toDataURL("image/png")}")`);
    };
    img.src = SITE_CONFIG.portraitSrc;

    return () => {
      cancelled = true;
    };
  }, []);

  // Unified 60fps spring physics for pendulum lanyard + 3D differential holo tilt
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const lanyardEl = lanyardRef.current;
    const passEl = passCardRef.current;
    const holoEl = holoStageRef.current;
    if (!lanyardEl || !passEl || !holoEl) return;

    let angle = -2.6;
    let targetAngle = 0;
    let isDraggingPass = false;
    let dragStartX = 0;
    let dragBaseAngle = 0;

    let holoHover = false;
    let curX = 0.36;
    let curY = 0.28;
    let tgtX = 0.36;
    let tgtY = 0.28;
    let ambientT = 0;
    let rafId = 0;

    const updateHoloTarget = (clientX: number, clientY: number) => {
      const rect = holoEl.getBoundingClientRect();
      tgtX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      tgtY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    };

    const onHoloEnter = (e: PointerEvent) => {
      holoHover = true;
      updateHoloTarget(e.clientX, e.clientY);
    };
    const onHoloMove = (e: PointerEvent) => {
      holoHover = true;
      updateHoloTarget(e.clientX, e.clientY);
    };
    const onHoloLeave = () => {
      holoHover = false;
    };

    const onWindowMove = (e: PointerEvent) => {
      if (isDraggingPass) {
        const dx = e.clientX - dragStartX;
        targetAngle = Math.max(
          -7.5,
          Math.min(7.5, dragBaseAngle - dx * 0.045)
        );
        return;
      }
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      targetAngle = -nx * 1.15;
    };

    const onPassDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest(".holo-stage") || target?.closest("button")) return;
      isDraggingPass = true;
      dragStartX = e.clientX;
      dragBaseAngle = angle;
      passEl.setPointerCapture?.(e.pointerId);
    };

    const onWindowUp = () => {
      if (!isDraggingPass) return;
      isDraggingPass = false;
      targetAngle = 0;
    };

    holoEl.addEventListener("pointerenter", onHoloEnter);
    holoEl.addEventListener("pointermove", onHoloMove);
    holoEl.addEventListener("pointerdown", onHoloEnter);
    holoEl.addEventListener("pointerleave", onHoloLeave);
    window.addEventListener("pointermove", onWindowMove, { passive: true });
    passEl.addEventListener("pointerdown", onPassDown);
    window.addEventListener("pointerup", onWindowUp);

    const tick = () => {
      const force = (targetAngle - angle) * 0.085;
      velocityRef.current = (velocityRef.current + force) * 0.87;
      angle += velocityRef.current;
      if (Math.abs(angle) > 0.005 || Math.abs(velocityRef.current) > 0.005) {
        lanyardEl.style.transform = `rotate(${angle.toFixed(3)}deg)`;
      }

      if (!holoHover) {
        ambientT += 0.011;
        tgtX = 0.5 + Math.sin(ambientT) * 0.24;
        tgtY = 0.42 + Math.cos(ambientT * 0.72) * 0.16;
      }

      const lerp = holoHover ? 0.16 : 0.05;
      curX += (tgtX - curX) * lerp;
      curY += (tgtY - curY) * lerp;

      const dx = curX - 0.5;
      const dy = curY - 0.5;
      const tiltScale = holoHover ? 1 : 0.34;

      holoEl.style.setProperty("--rx", `${(-dy * 22 * tiltScale).toFixed(2)}deg`);
      holoEl.style.setProperty("--ry", `${(dx * 24 * tiltScale).toFixed(2)}deg`);
      holoEl.style.setProperty("--mx", `${(curX * 100).toFixed(1)}%`);
      holoEl.style.setProperty("--my", `${(curY * 100).toFixed(1)}%`);
      holoEl.style.setProperty("--bgx", `${(curX * 100).toFixed(1)}%`);
      holoEl.style.setProperty("--bgy", `${(curY * 100).toFixed(1)}%`);
      holoEl.style.setProperty(
        "--hyp",
        Math.min(1, Math.hypot(dx * 2, dy * 2) * (holoHover ? 1.1 : 0.55)).toFixed(3)
      );
      holoEl.style.setProperty("--parx", `${(-dx * 9 * tiltScale).toFixed(2)}px`);
      holoEl.style.setProperty("--pary", `${(-dy * 9 * tiltScale).toFixed(2)}px`);
      holoEl.style.setProperty(
        "--angle",
        `${(118 + dx * 68 - dy * 42).toFixed(1)}deg`
      );
      holoEl.style.setProperty(
        "--sh-x",
        `${(-dx * 18 * tiltScale + 4).toFixed(1)}px`
      );
      holoEl.style.setProperty(
        "--sh-y",
        `${(-dy * 16 * tiltScale + 10).toFixed(1)}px`
      );

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      holoEl.removeEventListener("pointerenter", onHoloEnter);
      holoEl.removeEventListener("pointermove", onHoloMove);
      holoEl.removeEventListener("pointerdown", onHoloEnter);
      holoEl.removeEventListener("pointerleave", onHoloLeave);
      window.removeEventListener("pointermove", onWindowMove);
      passEl.removeEventListener("pointerdown", onPassDown);
      window.removeEventListener("pointerup", onWindowUp);
    };
  }, []);

  const handleBarcodeMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = barcodeRef.current;
    if (!svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = svg.getBoundingClientRect();
    const localX = ((e.clientX - r.left) / r.width) * 320;
    svg.querySelectorAll("rect").forEach((rect) => {
      const bx = Number(rect.getAttribute("data-bx") || 0);
      const dist = Math.abs(bx - localX);
      const lift = Math.max(0, 1 - dist / 46);
      rect.style.transform = `scaleY(${(1 + lift * 0.22).toFixed(3)})`;
      rect.style.opacity = (0.72 + lift * 0.28).toFixed(2);
    });
  };

  const handleBarcodeLeave = () => {
    const svg = barcodeRef.current;
    if (!svg) return;
    svg.querySelectorAll("rect").forEach((rect) => {
      rect.style.transform = "scaleY(1)";
      rect.style.opacity = "1";
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.url);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const foilMaskStyle = maskUrl
    ? { WebkitMaskImage: maskUrl, maskImage: maskUrl }
    : undefined;

  return (
    <section className="pass-column" aria-label="Personal Pass">
      <div
        ref={lanyardRef}
        className="lanyard-rig reveal-up"
        style={{ "--d": "90ms" } as React.CSSProperties}
      >
        <svg
          className="lanyard-svg"
          viewBox="0 0 240 76"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 38 0 L 112 60 M 202 0 L 128 60"
            stroke="#c42328"
            strokeWidth="1"
            strokeOpacity="0.72"
          />
          <rect
            x="109"
            y="58"
            width="22"
            height="10"
            rx="3"
            stroke="#c42328"
            strokeWidth="1.2"
            fill="#e8e4de"
          />
        </svg>

        <div ref={passCardRef} className="pass-card">
          <div className="pass-slot" aria-hidden="true" />
          <div className="pass-card-head">
            <span>CHISA.FYI · PERSONAL PASS</span>
            <span>№ {SITE_CONFIG.year}</span>
          </div>

          <div className="pass-body">
            <div
              ref={holoStageRef}
              className={`holo-stage${isHoloMode ? "" : " is-riso"}`}
              title="Move cursor across portrait to tilt 3D differential holo foil"
            >
              <div className="holo-card">
                <img
                  className="holo-img"
                  src={SITE_CONFIG.portraitSrc}
                  alt={SITE_CONFIG.portraitAlt}
                />
                <div className="holo-diff-foil" style={foilMaskStyle} />
                <div className="holo-counter-foil" style={foilMaskStyle} />
                <div className="holo-brushed" />
                <div className="holo-glare" />
                <div className="holo-engraving" />
                <div className="holo-rim" />
              </div>
            </div>

            <div className="pass-meta">
              <div>
                <div className="pass-identity-row">
                  <div className="pass-name-mask">
                    <h1 className="pass-name">{SITE_CONFIG.handle}</h1>
                  </div>
                  <span className="pass-ruby" title="Kuchiba Chisa">
                    {SITE_CONFIG.seal}
                  </span>
                </div>
                <div className="pass-role">{SITE_CONFIG.roleLine}</div>

                <div className="spec-table">
                  {SITE_CONFIG.specs.map((row) => (
                    <div key={row.key} className="spec-row">
                      <span className="spec-k">{row.key}</span>
                      <span className="spec-v">{row.value}</span>
                    </div>
                  ))}
                  <div className="spec-row">
                    <span className="spec-k">STATUS</span>
                    <span className="spec-v status-inline">
                      <span className="status-dot" aria-hidden="true" />
                      <span>{dict.statusText}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <div className="holo-hint">{dict.holoHint}</div>
                <svg
                  ref={barcodeRef}
                  className="barcode-svg"
                  viewBox="0 0 320 32"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  onPointerMove={handleBarcodeMove}
                  onPointerLeave={handleBarcodeLeave}
                >
                  {barcodeBars.map((bar, idx) => (
                    <rect
                      key={idx}
                      x={bar.x}
                      y={4}
                      width={bar.width}
                      height={28}
                      fill="#c42328"
                      data-bx={bar.x}
                    />
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p
        className="pass-bio reveal-up"
        style={{ "--d": "210ms" } as React.CSSProperties}
      >
        {SITE_CONFIG.bioTokens.map((token, idx) => (
          <Fragment key={token}>
            {idx > 0 && <span className="sep">/</span>}
            <span className="bio-token">{token}</span>
          </Fragment>
        ))}
      </p>

      <div
        className="pass-actions reveal-up"
        style={{ "--d": "280ms" } as React.CSSProperties}
      >
        <a
          className="print-btn print-btn--fill"
          href={SITE_CONFIG.githubUrl}
          target="_blank"
          rel="noreferrer"
        >
          <ScrambleText text="GITHUB @CHISAALTER ↗" />
        </a>
        <button
          className="print-btn"
          type="button"
          onClick={() => onOpenProjects("works")}
        >
          <ScrambleText text={dict.btnProjects} />
        </button>
        <button className="print-btn" type="button" onClick={handleCopy}>
          {copied ? dict.btnCopied : dict.btnCopy}
        </button>
      </div>
    </section>
  );
}
