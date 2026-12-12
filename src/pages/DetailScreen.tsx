import { useState } from "react";
import type { Language, Medicine } from "../types";
import { ui } from "../data";
import BackButton from "../components/BackButton";

type DetailScreenProps = {
  language: Language;
  medicine: Medicine;
  onBack: () => void;
};

export default function DetailScreen({
  language,
  medicine,
  onBack,
}: DetailScreenProps) {
  const [help, setHelp] = useState(false);
  const t = ui[language];

  return (
    <section className="screen detail-screen">
      <h1>{t.allInfo}</h1>

      <article className="official-info">
        <span>{t.verified}</span>

        <h2>{medicine.name[language]}</h2>
        <p>{medicine.use[language]}</p>

        <h3>{t.missedDose}</h3>
        <p>{medicine.missed[language]}</p>

        <h3>{t.uncertainty}</h3>
        <p>{t.uncertaintyText}</p>

        <p className="caution">{medicine.caution[language]}</p>

        {medicine.source && (
          <a
            href={medicine.source}
            rel="noreferrer"
            target="_blank"
          >
            {t.source}: {medicine.sourceLabel}
          </a>
        )}
      </article>

      <button
        className="specialist-button"
        onClick={() => setHelp(true)}
        type="button"
      >
        {t.specialist}
      </button>

      <BackButton label={t.back} onClick={onBack} />

      {help && (
        <div className="overlay" role="dialog" aria-modal="true">
          <div className="help-dialog">
            <button
              className="close"
              onClick={() => setHelp(false)}
              type="button"
              aria-label={t.back}
            >
              ×
            </button>

            <h2>{t.expertHelp}</h2>
            <a href="tel:112">{t.emergency}</a>
            <a href="tel:+421800123456">{t.pharmacist}</a>
            <p>{t.emergencyHint}</p>
          </div>
        </div>
      )}
    </section>
  );
}
