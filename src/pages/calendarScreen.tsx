import { useState } from "react";
import type {
  DoseStatus,
  Language,
  Medicine,
} from "../types";
import { ui } from "../data";
import Icon from "../components/Icon";
import WeekStrip from "../components/WeekStrip";
import MedicineCard from "../components/MedicineCard";
import BackButton from "../components/BackButton";

type CalendarScreenProps = {
  language: Language;
  initialDay: number;
  schedule: Record<number, Medicine[]>;
  statuses: Record<number, DoseStatus[]>;
  onStatuses: (statuses: Record<number, DoseStatus[]>) => void;
  onBack: () => void;
  onAdd: () => void;
  onDetail: (medicine: Medicine) => void;
  getWeekDates: (week: number) => Date[];
};

export default function CalendarScreen({
  language,
  initialDay,
  schedule,
  statuses,
  onStatuses,
  onBack,
  onAdd,
  onDetail,
  getWeekDates,
}: CalendarScreenProps) {
  const [selected, setSelected] = useState(initialDay);
  const [week, setWeek] = useState(0);

  const t = ui[language];
  const dates = getWeekDates(week);
  const selectedDate = dates[selected];

  const locale =
    language === "SK"
      ? "sk-SK"
      : language === "RU"
        ? "ru-RU"
        : "en-GB";

  const dateText = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(selectedDate);

  const dayMedicines = schedule[selected] ?? [];

  const markDone = (medicineIndex: number) => {
    onStatuses({
      ...statuses,
      [selected]: statuses[selected].map((status, index) =>
        index === medicineIndex ? "done" : status
      ),
    });
  };

  return (
    <section className="screen calendar-screen">
      <div className="calendar-title">
        {dateText} · {8 + week}. {t.week}
      </div>

      <button
        className="week-arrow left"
        aria-label={t.previousWeek}
        onClick={() => setWeek((value) => value - 1)}
        type="button"
      >
        <Icon file="877b3.svg" />
      </button>

      <button
        className="week-arrow right"
        aria-label={t.nextWeek}
        onClick={() => setWeek((value) => value + 1)}
        type="button"
      >
        <Icon file="3bc10.svg" />
      </button>

      <WeekStrip
        dates={dates}
        language={language}
        onSelect={setSelected}
        selected={selected}
        statuses={statuses}
      />

      <div className="medicine-stack">
        {dayMedicines.map((medicine, index) => {
          const status = statuses[selected][index] ?? "optional";

          return (
            <MedicineCard
              action={
                status === "done"
                  ? undefined
                  : status === "required"
                    ? t.take
                    : t.skip
              }
              key={`${selected}-${medicine.id}-${index}`}
              language={language}
              medicine={medicine}
              onAction={() => markDone(index)}
              onOpen={() => onDetail(medicine)}
              status={status}
            />
          );
        })}

        {statuses[selected].every((status) => status === "done") && (
          <div className="all-done">
            <span>✓</span>
            <p>{t.allDone}</p>
          </div>
        )}
      </div>

      <BackButton label={t.back} onClick={onBack} />

      <button
        className="floating-add"
        aria-label={t.addMedicine}
        onClick={onAdd}
        type="button"
      >
        <Icon file="28c0b.svg" />
      </button>
    </section>
  );
}
