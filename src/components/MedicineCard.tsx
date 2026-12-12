import type { DoseStatus, Language, Medicine } from "../types";

type MedicineCardProps = {
  medicine: Medicine;
  language: Language;
  status?: DoseStatus;
  action?: string;
  onAction?: () => void;
  onOpen?: () => void;
};

export default function MedicineCard({
  medicine,
  language,
  status = "optional",
  action,
  onAction,
  onOpen,
}: MedicineCardProps) {
  return (
    <article
      className={`medicine-card ${status}`}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === "Enter") onOpen?.();
      }}
      role={onOpen ? "button" : undefined}
      tabIndex={onOpen ? 0 : undefined}
    >
      <div>
        <h3>{medicine.name[language]}</h3>
        <p>{medicine.description[language]}</p>
      </div>

      {action && (
        <button
          className={status === "required" ? "danger-button" : "light-button"}
          onClick={(event) => {
            event.stopPropagation();
            onAction?.();
          }}
          type="button"
        >
          {action}
        </button>
      )}
    </article>
  );
}
