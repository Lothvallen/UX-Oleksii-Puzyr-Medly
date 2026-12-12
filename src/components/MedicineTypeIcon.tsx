import type { MedicineKind } from "../types";

type MedicineTypeIconProps = {
  type: MedicineKind;
};

export default function MedicineTypeIcon({
  type,
}: MedicineTypeIconProps) {
  return (
    <span
      className={`medicine-type-icon ${type}`}
      aria-hidden="true"
    >
      <i />
    </span>
  );
}
