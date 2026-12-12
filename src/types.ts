export type Screen = "home" | "calendar" | "add" | "search" | "added" | "detail";

export type MedicineKind = "tablet" | "capsule" | "liquid" | "injection";

export type Language = "SK" | "EN" | "RU";

export type DoseStatus = "required" | "optional" | "done";

export type Medicine = {
  id: string;
  kind: MedicineKind;
  name: Record<Language, string>;
  description: Record<Language, string>;
  use: Record<Language, string>;
  missed: Record<Language, string>;
  caution: Record<Language, string>;
  source: string;
  sourceLabel: string;
};

export type NewMedicinePayload = {
  medicine: Medicine;
  days: number[];
  status: Exclude<DoseStatus, "done">;
};
