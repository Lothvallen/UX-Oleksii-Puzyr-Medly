import { useState } from "react";
import type { Language, Medicine } from "../types";
import { ui, medicines } from "../data";
import MedicineCard from "../components/MedicineCard";
import BackButton from "../components/BackButton";

type ListScreenProps = {
  language: Language;
  added: boolean;
  selectMode?: boolean;
  onBack: () => void;
  onDetail: (medicine: Medicine) => void;
  onSelect?: (medicine: Medicine) => void;
};

export default function ListScreen({
  language,
  added,
  selectMode = false,
  onBack,
  onDetail,
  onSelect,
}: ListScreenProps) {
  const [query, setQuery] = useState("");
  const t = ui[language];

  const filtered = medicines.filter((medicine) =>
    `${Object.values(medicine.name).join(" ")} ${Object.values(
      medicine.description
    ).join(" ")}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <section className="screen list-screen">
      <h1>{selectMode ? t.chooseAdded : added ? t.added : t.search}</h1>

      {(!added || selectMode) && (
        <label className="search-field">
          <input
            aria-label={t.medicineName}
            autoFocus
            enterKeyHint="search"
            inputMode="search"
            placeholder={t.medicineName}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <span />
        </label>
      )}

      <div className="list-cards">
        {filtered.map((medicine) => (
          <div className="selectable-medicine-row" key={medicine.id}>
            <MedicineCard
              language={language}
              medicine={medicine}
              onOpen={() =>
                selectMode
                  ? onSelect?.(medicine)
                  : onDetail(medicine)
              }
            />

            <button
              aria-label={`${t.details}: ${medicine.name[language]}`}
              className="medicine-details-button"
              onClick={() => onDetail(medicine)}
              type="button"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        ))}

        {!filtered.length && (
          <div className="not-found">
            <h2>{t.notFound}</h2>
            <p>{t.notFoundHint}</p>
            <button
              onClick={() => onDetail(medicines[0])}
              type="button"
            >
              {t.contact}
            </button>
          </div>
        )}
      </div>

      <BackButton label={t.back} onClick={onBack} />
    </section>
  );
}
