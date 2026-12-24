const MONTH_NAMES_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Formats an ISO calendar date string ("2026-12-20") without creating a UTC Date object
 * that could shift calendar days across timezones.
 */
export function formatCalendarDate(isoDate: string, style: "short" | "full" = "full"): string {
  const match = ISO_DATE_PATTERN.exec(isoDate.trim());
  if (!match) {
    throw new Error(`Invalid ISO calendar date: "${isoDate}"`);
  }

  const year = match[1]!;
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const monthName = MONTH_NAMES_SHORT[monthIndex];

  if (!monthName || day < 1 || day > 31) {
    throw new Error(`Out-of-range ISO calendar date: "${isoDate}"`);
  }

  const paddedDay = day.toString().padStart(2, "0");
  return style === "short" ? `${paddedDay} ${monthName}` : `${paddedDay} ${monthName} ${year}`;
}
