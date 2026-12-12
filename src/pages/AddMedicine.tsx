
import { useState } from "react";
import type {
  DoseStatus,
  Language,
  Medicine,
  MedicineKind,
  NewMedicinePayload,
} from "../types";
import {
  ui,
  medicines,
  weekDays,
} from "../data";
import Icon from "../components/Icon";
import MedicineTypeIcon from "../components/MedicineTypeIcon";

type AddMedicineProps = {
  language: Language;
  defaultDay: number;
  initialMedicine: Medicine | null;
  onBack: () => void;
  onSearch: () => void;
  onSave: (payload: NewMedicinePayload) => void;
};

export default function AddMedicine({
  language,
  defaultDay,
  initialMedicine,
  onBack,
  onSearch,
  onSave,
}: AddMedicineProps) {
  const t = ui[language];

  const initialKind = initialMedicine?.kind ?? "tablet";

  const initialDoseOptions =
    t[`${initialKind}Unit` as
      | "tabletUnit"
      | "capsuleUnit"
      | "liquidUnit"
      | "injectionUnit"];

  const [kind, setKind] = useState<MedicineKind>(initialKind);

  const [dose, setDose] = useState(
    initialDoseOptions[
      initialKind === "tablet"
        ? Math.min(3, initialDoseOptions.length - 1)
        : 0
    ]
  );

  const [repeat, setRepeat] = useState("once");
  const [selectedDays, setSelectedDays] = useState<number[]>([defaultDay]);
  const [taper, setTaper] = useState(false);
  const [scanOpen, setScanOpen] = useState(false);
  const [saveChoiceOpen, setSaveChoiceOpen] = useState(false);
  const [name, setName] = useState(initialMedicine?.name[language] ?? "");
  const [selectedPreset, setSelectedPreset] = useState<Medicine | null>(
    initialMedicine
  );

  const doseOptions =
    t[`${kind}Unit` as
      | "tabletUnit"
      | "capsuleUnit"
      | "liquidUnit"
      | "injectionUnit"];

  const suggestions =
    name.trim().length > 0
      ? medicines
          .filter((medicine) =>
            `${Object.values(medicine.name).join(" ")} ${Object.values(
              medicine.description
            ).join(" ")}`
              .toLowerCase()
              .includes(name.toLowerCase())
          )
          .slice(0, 4)
      : [];

  const chooseKind = (next: MedicineKind) => {
    setKind(next);

    const options =
      t[`${next}Unit` as
        | "tabletUnit"
        | "capsuleUnit"
        | "liquidUnit"
        | "injectionUnit"];

    setDose(
      options[next === "tablet" ? Math.min(3, options.length - 1) : 0]
    );
  };

  const toggleDay = (day: number) =>
    setSelectedDays((current) =>
      current.includes(day)
        ? current.filter((value) => value !== day)
        : [...current, day]
    );

  const repeats = [
    { id: "once", label: t.once },
    { id: "daily", label: t.daily },
    { id: "other", label: t.everyOther },
  ];

  const medicineToSave = (): Medicine => {
    if (selectedPreset) return selectedPreset;

    const normalized = name.trim().toLowerCase();

    const knownMedicine = medicines.find((medicine) =>
      Object.values(medicine.name).some(
        (value) => value.toLowerCase() === normalized
      )
    );

    if (knownMedicine) return knownMedicine;

    const enteredName = name.trim();

    return {
      id: `custom-${Date.now()}`,
      kind,
      name: {
        SK: enteredName,
        EN: enteredName,
        RU: enteredName,
      },
      description: {
        SK: "Používateľom pridaný liek",
        EN: "User-added medicine",
        RU: "Лекарство, добавленное пользователем",
      },
      use: {
        SK: "Riaďte sa príbalovým letákom a pokynmi lekára alebo lekárnika.",
        EN: "Follow the package leaflet and instructions from your doctor or pharmacist.",
        RU: "Следуйте инструкции к препарату и рекомендациям врача или фармацевта.",
      },
      missed: {
        SK: "Pokyny pre vynechanú dávku sa líšia podľa lieku. Overte ich v príbalovom letáku alebo u odborníka.",
        EN: "Missed-dose instructions vary by medicine. Check the package leaflet or ask a healthcare professional.",
        RU: "Правила при пропуске дозы зависят от препарата. Проверьте инструкцию или обратитесь к специалисту.",
      },
      caution: {
        SK: "Neužívajte dvojnásobnú dávku bez výslovného pokynu odborníka.",
        EN: "Do not take a double dose unless a healthcare professional specifically tells you to.",
        RU: "Не принимайте двойную дозу без прямого указания специалиста.",
      },
      source: "",
      sourceLabel: "",
    } satisfies Medicine;
  };

  const finishSave = (status: Exclude<DoseStatus, "done">) => {
    onSave({
      medicine: medicineToSave(),
      days: selectedDays.length ? selectedDays : [defaultDay],
      status,
    });
  };

  return (
    <section className="screen form-screen">
      <header className="form-header">
        <button
          className="top-back"
          onClick={onBack}
          type="button"
          aria-label={t.back}
        >
          ‹
        </button>

        <h1>{t.addMedicine}</h1>

        <button
          className="scan-button"
          onClick={() => setScanOpen(true)}
          type="button"
          aria-label={t.scan}
        >
          <span />
        </button>
      </header>

      <div className="autocomplete">
        <label className="field">
          <span>{t.name}</span>
          <input
            autoComplete="off"
            enterKeyHint="search"
            inputMode="search"
            placeholder={t.medicineName}
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setSelectedPreset(null);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" && suggestions[0]) {
                event.preventDefault();
                setName(suggestions[0].name[language]);
                setSelectedPreset(suggestions[0]);
              }
            }}
          />
        </label>

        {name && !selectedPreset && (
          <div className="suggestions">
            {suggestions.map((medicine) => (
              <button
                key={medicine.id}
                onClick={() => {
                  setName(medicine.name[language]);
                  setSelectedPreset(medicine);
                }}
                type="button"
              >
                <strong>{medicine.name[language]}</strong>
                <small>{medicine.description[language]}</small>
              </button>
            ))}

            {!suggestions.length && <p>{t.noSuggestions}</p>}
          </div>
        )}
      </div>

      <button className="added-link" onClick={onSearch} type="button">
        <Icon file="8e57c.svg" />
        {t.chooseAdded}
      </button>

      <label className="field">
        <span>{t.dosage}</span>
        <select
          value={dose}
          onChange={(event) => setDose(event.target.value)}
        >
          {doseOptions.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </label>

      <fieldset>
        <legend>{t.medicineType}</legend>

        <div className="type-grid">
          {(
            ["tablet", "capsule", "liquid", "injection"] as MedicineKind[]
          ).map((type) => (
            <button
              className={kind === type ? "selected" : ""}
              key={type}
              onClick={() => chooseKind(type)}
              type="button"
            >
              <span>{t[type]}</span>
              <MedicineTypeIcon type={type} />
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>{t.repeat}</legend>

        <div className="choice-row">
          {repeats.map((value) => (
            <button
              className={repeat === value.id ? "selected" : ""}
              key={value.id}
              onClick={() => setRepeat(value.id)}
              type="button"
            >
              {value.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="weekday-settings">
        <span>{t.byWeekday}</span>

        <div className="mini-week">
          {weekDays[language].map((day, index) => (
            <button
              className={selectedDays.includes(index) ? "selected" : ""}
              key={day}
              onClick={() => toggleDay(index)}
              type="button"
            >
              <small>{day}</small>
              <strong>{index + 1}</strong>
            </button>
          ))}
        </div>
      </div>

      <div className="date-row">
        <label>
          <span>{t.start}</span>
          <input defaultValue="2026-11-15" type="date" />
        </label>

        <label>
          <span>{t.end}</span>
          <input defaultValue="2026-11-16" type="date" />
        </label>
      </div>

      <label className="taper-row">
        <input
          checked={taper}
          onChange={(event) => setTaper(event.target.checked)}
          type="checkbox"
        />
        <span>{t.taper}</span>
      </label>

      {taper && (
        <div className="taper-panel">
          <label>
            {t.steps}
            <input defaultValue="3" min="2" type="number" />
          </label>

          <label>
            {t.interval}
            <select defaultValue="7">
              <option value="7">{t.days7}</option>
              <option value="14">{t.days14}</option>
            </select>
          </label>
        </div>
      )}

      <label className="field appointment-field">
        <span>{t.appointment}</span>
        <input placeholder={t.appointmentHint} />
        <input type="datetime-local" />
      </label>

      <button
        className="primary-save"
        disabled={!name.trim()}
        onClick={() => setSaveChoiceOpen(true)}
        type="button"
      >
        {t.save}
      </button>

      {scanOpen && (
        <div
          className="overlay"
          role="dialog"
          aria-modal="true"
          aria-label={t.scan}
        >
          <div className="scan-dialog">
            <button
              className="close"
              onClick={() => setScanOpen(false)}
              type="button"
              aria-label={t.back}
            >
              ×
            </button>

            <div className="scan-frame">
              <i />
              <i />
              <i />
              <i />
              <span />
            </div>

            <h2>{t.scan}</h2>
            <p>{t.scanHint}</p>

            <button
              onClick={() => {
                setName(medicines[0].name[language]);
                setSelectedPreset(medicines[0]);
                setScanOpen(false);
              }}
              type="button"
            >
              {t.scanDemo}
            </button>
          </div>
        </div>
      )}

      {saveChoiceOpen && (
        <div
          className="overlay"
          role="dialog"
          aria-modal="true"
          aria-label={t.skipChoiceTitle}
        >
          <div className="save-choice-dialog">
            <button
              className="close"
              onClick={() => setSaveChoiceOpen(false)}
              type="button"
              aria-label={t.back}
            >
              ×
            </button>

            <h2>{t.skipChoiceTitle}</h2>
            <p>{t.skipChoiceHint}</p>

            <button
              className="optional-choice"
              onClick={() => finishSave("optional")}
              type="button"
            >
              <i />
              {t.maySkip}
            </button>

            <button
              className="required-choice"
              onClick={() => finishSave("required")}
              type="button"
            >
              <i />
              {t.mustTake}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
