export type OwnerFilter = "all" | "mine";

export const ownerFilterOptions: { value: OwnerFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "mine", label: "Mine" },
];
