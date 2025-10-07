export const formatAadhaar = (n: string) =>
  n
    .replace(/\D/g, "")
    .slice(0, 12)
    .replace(/(\d{4})(\d{4})(\d{0,4})/, (_m, a, b, c) =>
      [a, b, c].filter(Boolean).join(" "),
    );

export const genders = [
  { value: "Male", label: "Male" },
  { value: "Female", label: "Female" },
  { value: "Other", label: "Other" },
];

export function safeDate(yyyyMmDd: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(yyyyMmDd || "")) return "DD/MM/YYYY";
  const [y, m, d] = yyyyMmDd.split("-");
  return `${d}/${m}/${y}`; // DD/MM/YYYY
}
