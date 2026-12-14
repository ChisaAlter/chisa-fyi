"use client";

import { useCallback, useEffect, useState } from "react";
import { I18N, SITE_CONFIG, type Locale, type SheetId } from "@/data/site";
import { EditorialLedger } from "./EditorialLedger";
import { PersonalPass } from "./PersonalPass";
import { RegistrationBackground } from "./RegistrationBackground";
import { ScrambleText } from "./ScrambleText";

export function HomeClient() {
  const [locale, setLocale] = useState<Locale>("en");
  const [activeSheet, setActiveSheet] = useState<SheetId>("index");
  const [isHoloMode, setIsHoloMode] = useState(true);
  const [kickSignal, setKickSignal] = useState(0);

  const dict = I18N[locale];

  const handleSelectSheet = useCallback((sheet: SheetId) => {
    setActiveSheet(sheet);
    setKickSignal((n) => n + 1);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "en" ? "en" : "zh-CN";
  }, [locale]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "1") handleSelectSheet("index");
      if (e.key === "2") handleSelectSheet("works");
      if (e.key === "3") handleSelectSheet("about");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleSelectSheet]);

  return (
    <>
      <RegistrationBackground />

      <header
        className="topbar reveal-up"
        style={{ "--d": "40ms" } as React.CSSProperties}
      >
        <a
          href="#top"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault();
            handleSelectSheet("index");
          }}
        >
          <span className="double-ring" aria-hidden="true" />
          <ScrambleText text="CHISA.FYI" />
        </a>

        <div className="top-center">
          <button
            className={`top-toggle${isHoloMode ? " is-on" : ""}`}
            type="button"
            title="Toggle Differential Holo Foil / Risograph Ink"
            onClick={() => setIsHoloMode((prev) => !prev)}
          >
            <span className="switch-capsule" aria-hidden="true">
              <i />
            </span>
            <ScrambleText text={isHoloMode ? "HOLO FOIL" : "RISO INK"} />
          </button>
        </div>

        <nav className="top-nav" aria-label="Main navigation">
          {(
            [
              { id: "index", label: dict.navIndex },
              { id: "works", label: dict.navWorks },
              { id: "about", label: dict.navAbout },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              className={`top-link${activeSheet === item.id ? " is-active" : ""}`}
              type="button"
              onClick={() => handleSelectSheet(item.id)}
            >
              <ScrambleText text={item.label} />
            </button>
          ))}
          <button
            className="lang-btn"
            type="button"
            title="Switch EN / 中文"
            onClick={() => setLocale((prev) => (prev === "en" ? "zh" : "en"))}
          >
            {dict.langBtn}
          </button>
          <a
            className="top-box-btn"
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            <ScrambleText text="GITHUB ↗" />
          </a>
        </nav>
      </header>

      <main className="sheet-grid" id="top">
        <PersonalPass
          dict={dict}
          isHoloMode={isHoloMode}
          kickSignal={kickSignal}
          onOpenProjects={handleSelectSheet}
        />

        <EditorialLedger
          locale={locale}
          dict={dict}
          activeSheet={activeSheet}
          onSelectSheet={handleSelectSheet}
        />
      </main>
    </>
  );
}
