export const addTwo = (a: number, b: number) => a + b;

export const formatDate = (
  date: string | number | Date | null | undefined,
  options: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  },
): string => {
  if (!date) return "";
  const dateObj = new Date(date as string | number | Date);
  return dateObj.toLocaleString("en-US", options).replace(",", "");
};
