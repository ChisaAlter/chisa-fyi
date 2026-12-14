"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  PROJECTS,
  SITE_CONFIG,
  type Locale,
  type LocaleDictionary,
  type ProjectItem,
  type ProjectLang,
  type SheetId,
} from "@/data/site";
import { ScrambleText } from "./ScrambleText";

interface EditorialLedgerProps {
  locale: Locale;
  dict: LocaleDictionary;
  activeSheet: SheetId;
  onSelectSheet: (sheet: SheetId) => void;
}

const FILTER_OPTIONS: ("ALL" | ProjectLang)[] = [
  "ALL",
  "TypeScript",
  "Go",
  "JavaScript",
];

function ProjectRow({
  item,
  index,
  locale,
  baseDelay,
}: {
  item: ProjectItem;
  index: number;
  locale: Locale;
  baseDelay: number;
}) {
  const code = String(index + 1).padStart(2, "0");
  const desc = locale === "en" ? item.descEn : item.descZh;

  return (
    <a
      className="sheet-row stagger-item"
      style={{ "--sd": `${baseDelay + index * 42}ms` } as React.CSSProperties}
      href={item.url}
      target="_blank"
      rel="noreferrer"
    >
      <span className="sheet-code-slot">
        <span>{code}</span>
        <span>{code}</span>
      </span>
      <div style={{ minWidth: 0 }}>
        <div className="sheet-name">
          <span>{item.name}</span>
          <span className="sheet-lang">{item.lang}</span>
        </div>
        <div className="sheet-desc">{desc}</div>
      </div>
      <span className="sheet-arrow" aria-hidden="true">
        <i>↗</i>
        <i>↗</i>
      </span>
    </a>
  );
}

export function EditorialLedger({
  locale,
  dict,
  activeSheet,
  onSelectSheet,
}: EditorialLedgerProps) {
  const [langFilter, setLangFilter] = useState<"ALL" | ProjectLang>("ALL");
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const tabButtonRefs = useRef<Record<SheetId, HTMLButtonElement | null>>({
    index: null,
    works: null,
    about: null,
  });
  const [glider, setGlider] = useState<{ left: number; width: number }>({
    left: 0,
    width: 68,
  });

  const updateGlider = useCallback(() => {
    const parent = tabsRef.current;
    const activeBtn = tabButtonRefs.current[activeSheet];
    if (!parent || !activeBtn) return;
    const parentRect = parent.getBoundingClientRect();
    const rect = activeBtn.getBoundingClientRect();
    setGlider({
      left: Number((rect.left - parentRect.left).toFixed(1)),
      width: Number(rect.width.toFixed(1)),
    });
  }, [activeSheet]);

  useEffect(() => {
    const id = requestAnimationFrame(updateGlider);
    window.addEventListener("resize", updateGlider);
    document.fonts?.ready.then(updateGlider);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", updateGlider);
    };
  }, [updateGlider, locale]);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const filteredProjects =
    langFilter === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.lang === langFilter);

  return (
    <aside
      className="ledger-col reveal-up"
      style={{ "--d": "150ms" } as React.CSSProperties}
      aria-label="Personal homepage index"
    >
      <div>
        <div ref={tabsRef} className="ledger-tabs" role="tablist">
          <div className="ledger-tab-group">
            {(
              [
                { id: "index", label: dict.tabIndex },
                { id: "works", label: dict.tabWorks },
                { id: "about", label: dict.tabAbout },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                ref={(el) => {
                  tabButtonRefs.current[tab.id] = el;
                }}
                className={`ledger-tab${
                  activeSheet === tab.id ? " is-active" : ""
                }`}
                role="tab"
                aria-selected={activeSheet === tab.id}
                type="button"
                onClick={() => onSelectSheet(tab.id)}
              >
                <ScrambleText text={tab.label} />
              </button>
            ))}
          </div>
          <span className="ledger-stamp">CHISA.FYI</span>
          <span
            className="tab-glider"
            aria-hidden="true"
            style={{
              width: `${glider.width}px`,
              transform: `translateX(${glider.left}px)`,
            }}
          />
        </div>

        {/* PANEL 01: INDEX */}
        {activeSheet === "index" && (
          <section key={`index-${locale}`} aria-label={dict.tabIndex}>
            <div
              className="ledger-subhead stagger-item"
              style={{ "--sd": "0ms" } as React.CSSProperties}
            >
              <span>{dict.nowHead}</span>
              <span>{SITE_CONFIG.nowDate}</span>
            </div>
            <div className="now-list">
              <div
                className="now-row stagger-item"
                style={{ "--sd": "45ms" } as React.CSSProperties}
              >
                <span className="now-k">BUILDING</span>
                <div className="now-v">
                  {dict.nowBuildingPrefix}
                  <strong>Wisle</strong>
                  {locale === "en" ? ", " : "、"}
                  <strong>WhaleIsle-MyGo</strong>
                  {locale === "en" ? ", and " : " 与 "}
                  <strong>ChisaBot</strong>
                  {dict.nowBuildingSuffix}
                </div>
              </div>
              <div
                className="now-row stagger-item"
                style={{ "--sd": "90ms" } as React.CSSProperties}
              >
                <span className="now-k">PLAYING</span>
                <div className="now-v">
                  {dict.nowPlayingPrefix}
                  <strong>{dict.nowPlayingHighlight}</strong>
                  {dict.nowPlayingSuffix}
                </div>
              </div>
            </div>

            <div
              className="ledger-subhead stagger-item"
              style={{ "--sd": "130ms" } as React.CSSProperties}
            >
              <span>{dict.selectedHead}</span>
              <button
                className="subhead-link"
                type="button"
                onClick={() => onSelectSheet("works")}
              >
                <ScrambleText text={dict.viewAll} />
              </button>
            </div>

            <div className="works-group">
              {featuredProjects.map((item, idx) => (
                <ProjectRow
                  key={item.name}
                  item={item}
                  index={idx}
                  locale={locale}
                  baseDelay={170}
                />
              ))}
            </div>

            <div
              className="elsewhere-grid stagger-item"
              style={{ "--sd": "390ms" } as React.CSSProperties}
            >
              <a
                className="elsewhere-cell"
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <div className="elsewhere-k">GITHUB</div>
                <div className="elsewhere-v">
                  <ScrambleText text={`${SITE_CONFIG.githubHandle} ↗`} />
                </div>
              </a>
              <div className="elsewhere-cell">
                <div className="elsewhere-k">DOMAIN</div>
                <div className="elsewhere-v">{SITE_CONFIG.domain}</div>
              </div>
              <div className="elsewhere-cell">
                <div className="elsewhere-k">STACK</div>
                <div className="elsewhere-v">{SITE_CONFIG.stackSummary}</div>
              </div>
            </div>
          </section>
        )}

        {/* PANEL 02: PROJECTS */}
        {activeSheet === "works" && (
          <section key={`works-${locale}`} aria-label={dict.tabWorks}>
            <div
              className="filter-row stagger-item"
              style={{ "--sd": "0ms" } as React.CSSProperties}
            >
              {FILTER_OPTIONS.map((lang) => (
                <button
                  key={lang}
                  className={`filter-chip${
                    langFilter === lang ? " is-active" : ""
                  }`}
                  type="button"
                  onClick={() => setLangFilter(lang)}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
            <div
              className="ledger-subhead stagger-item"
              style={{ "--sd": "40ms" } as React.CSSProperties}
            >
              <span>PUBLIC REPOSITORIES · @CHISAALTER</span>
              <span>
                {String(filteredProjects.length).padStart(2, "0")} ITEMS
              </span>
            </div>
            <div className="works-scroll works-group">
              {filteredProjects.map((item, idx) => (
                <ProjectRow
                  key={`${langFilter}-${item.name}`}
                  item={item}
                  index={idx}
                  locale={locale}
                  baseDelay={60}
                />
              ))}
            </div>
          </section>
        )}

        {/* PANEL 03: ABOUT */}
        {activeSheet === "about" && (
          <section key={`about-${locale}`} aria-label={dict.tabAbout}>
            <div
              className="ledger-subhead stagger-item"
              style={{ "--sd": "0ms" } as React.CSSProperties}
            >
              <span>{dict.aboutHead}</span>
              <span>CHISAALTER</span>
            </div>

            <div
              className="about-copy stagger-item"
              style={{ "--sd": "50ms" } as React.CSSProperties}
            >
              <p>
                <strong>{SITE_CONFIG.handle}</strong> — Programmer / Games /
                Anime / AI Agent.
              </p>
              <p>{dict.aboutLine2}</p>
            </div>

            <div
              className="ledger-subhead stagger-item"
              style={{ "--sd": "100ms" } as React.CSSProperties}
            >
              <span>{dict.stackHead}</span>
              <span>{SITE_CONFIG.year}</span>
            </div>

            <div className="stack-table">
              {SITE_CONFIG.toolbox.map((row, idx) => (
                <div
                  key={row.key}
                  className="stack-row stagger-item"
                  style={{ "--sd": `${140 + idx * 40}ms` } as React.CSSProperties}
                >
                  <span className="stack-k">{row.key}</span>
                  <span className="stack-v">{row.value}</span>
                </div>
              ))}
            </div>

            <div
              className="chisa-note stagger-item"
              style={{ "--sd": "310ms" } as React.CSSProperties}
            >
              <span>{dict.chisaNote}</span>
              <em>{SITE_CONFIG.chisaQuote}</em>
            </div>
          </section>
        )}
      </div>

      <footer className="sheet-footer">
        <span>{dict.status[activeSheet]}</span>
        <span>CHISA.FYI · {SITE_CONFIG.year}</span>
      </footer>
    </aside>
  );
}
