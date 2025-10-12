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
  const year = parseInt(y, 10);
  const month = parseInt(m, 10);
  const day = parseInt(d, 10);
  const date = new Date(year, month - 1, day);

  // Check if the date is valid and matches the input values
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return "DD/MM/YYYY";
  }

  return `${d}/${m}/${y}`; // DD/MM/YYYY
}

export const parseDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};
