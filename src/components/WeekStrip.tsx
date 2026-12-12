import type { DoseStatus, Language } from "../types";
import DotRow from "./DotRow";

type WeekStripProps = {
  days: string[];
  selected: number;
  onSelect: (day: number) => void;
  statuses: Record<number, DoseStatus[]>;
  dates: Date[];
};

export default function WeekStrip({
  days,
  selected,
  onSelect,
  statuses,
  dates,
}: WeekStripProps) {
  return (
    <div className="week-strip">
      {days.map((day, index) => (
        <button
          aria-label={`${day} ${dates[index].getDate()}`}
          className={`day ${selected === index ? "selected" : ""}`}
          key={day}
          onClick={() => onSelect(index)}
          type="button"
        >
          <strong>{day}</strong>
          <span>{dates[index].getDate()}</span>
          <DotRow statuses={statuses[index] ?? []} />
        </button>
      ))}
    </div>
  );
}
