import type { DoseStatus, Language } from "../types";
import { weekDays } from "../data";
import DotRow from "./DotRow";

type WeekStripProps = {
  dates: Date[];
  language: Language;
  onSelect: (day: number) => void;
  selected: number;
  statuses: Record<number, DoseStatus[]>;
};

export default function WeekStrip({
  dates,
  language,
  onSelect,
  selected,
  statuses,
}: WeekStripProps) {
  return (
    <div className="week-strip">
      {dates.map((date, index) => (
        <button
          aria-label={`${weekDays[language][index]} ${date.getDate()}`}
          className={`day ${selected === index ? "selected" : ""}`}
          key={index}
          onClick={() => onSelect(index)}
          type="button"
        >
          <strong>{weekDays[language][index]}</strong>
          <span>{date.getDate()}</span>
          <DotRow statuses={statuses[index] ?? []} />
        </button>
      ))}
    </div>
  );
}
