import { useState } from "react";
import type { DoseStatus, Language } from "../types";
import { ui } from "../data";
import Icon from "../components/Icon";
import WeekStrip from "../components/WeekStrip";

type HomeProps = {
  language: Language;
  onLanguage: (language: Language) => void;
  onCalendar: (day: number) => void;
  statuses: Record<number, DoseStatus[]>;
  getWeekDates: (week: number) => Date[];
};

export default function Home({
  language,
  onLanguage,
  onCalendar,
  statuses,
  getWeekDates,
}: HomeProps) {
  const [bell, setBell] = useState(true);
  const t = ui[language];
  const dates = getWeekDates(0);

  return (
    <section className="screen home-screen" aria-label="Medly">
      <header className="home-header">
        <h1>Medly</h1>
        <div className="header-actions">
          <label className="language-picker">
            <span className="sr-only">Language</span>
            <select
              value={language}
              onChange={(event) =>
                onLanguage(event.target.value as Language)
              }
            >
              <option>SK</option>
              <option>EN</option>
              <option>RU</option>
            </select>
          </label>
          <span className="profile-dot">
            <Icon file="9247a.svg" />
          </span>
        </div>
      </header>

      <nav className="mode-tabs" aria-label="Navigation">
        <button className="active" type="button">
          <Icon file="8fe08.svg" />
        </button>
        <button type="button">
          <Icon file="f50ac.svg" />
        </button>
        <button type="button">
          <Icon file="bc1c6.svg" />
        </button>
        <button type="button">
          <Icon file="fd1d8.svg" />
        </button>
        <button type="button">
          <Icon file="6b6db.svg" />
        </button>
      </nav>

      <article className="advice-card">
        <h2>{t.adviceTitle}</h2>
        <div className="advice-content">
          <p>{t.advice}</p>
        </div>
        <Icon className="more-icon" file="13606.svg" />
      </article>

      <div className="home-calendar">
        <WeekStrip
          dates={dates}
          language={language}
          onSelect={onCalendar}
          selected={-1}
          statuses={statuses}
        />
      </div>

      <div className="dashboard-grid">
        <div className="quick-card">
          <button
            aria-label={bell ? t.notificationsOn : t.notificationsOff}
            aria-pressed={!bell}
            className={`round-icon bell-button ${bell ? "" : "off"}`}
            onClick={() => setBell((value) => !value)}
            type="button"
          >
            <Icon file="3abcd.svg" />
            {!bell && <span className="bell-slash" />}
          </button>

          <button
            aria-label="Shopping list"
            className="round-icon"
            type="button"
          >
            <Icon file="fb023.svg" />
          </button>

          <button
            aria-label="Settings"
            className="round-icon"
            type="button"
          >
            <Icon file="88534.svg" />
          </button>

          <button
            aria-label="Bluetooth"
            className="round-icon"
            type="button"
          >
            <Icon file="6c3f1.svg" />
          </button>
        </div>

        <div className="chart-card" aria-label="Adherence overview">
          {[104, 57, 52, 75, 94, 113, 104, 42].map((height, index) => (
            <i
              className={
                index === 0 || (index >= 4 && index <= 6)
                  ? "green"
                  : ""
              }
              key={height + index}
              style={{ height: `${height / 1.12}px` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
