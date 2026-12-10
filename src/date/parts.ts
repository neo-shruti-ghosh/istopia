// Internal (not exported from the package): read and build dates field by field in local
// time or UTC, so every date helper supports the same `{ utc }` option.

export interface DateOptions {
  /** Use UTC instead of the machine's local time zone. Defaults to `false`. */
  utc?: boolean;
}

export interface DateParts {
  year: number;
  /** 0-11, like `Date#getMonth`. */
  month: number;
  day: number;
  hours: number;
  minutes: number;
  seconds: number;
  milliseconds: number;
}

export const getParts = (date: Date, utc: boolean): DateParts =>
  utc
    ? {
        year: date.getUTCFullYear(),
        month: date.getUTCMonth(),
        day: date.getUTCDate(),
        hours: date.getUTCHours(),
        minutes: date.getUTCMinutes(),
        seconds: date.getUTCSeconds(),
        milliseconds: date.getUTCMilliseconds(),
      }
    : {
        year: date.getFullYear(),
        month: date.getMonth(),
        day: date.getDate(),
        hours: date.getHours(),
        minutes: date.getMinutes(),
        seconds: date.getSeconds(),
        milliseconds: date.getMilliseconds(),
      };

// Uses setFullYear rather than the Date constructor, which maps years 0-99 to 1900-1999.
// Out-of-range fields roll over (day 32 -> next month), like the Date constructor.
export const fromParts = (parts: DateParts, utc: boolean): Date => {
  const date = new Date(0);
  if (utc) {
    date.setUTCFullYear(parts.year, parts.month, parts.day);
    date.setUTCHours(parts.hours, parts.minutes, parts.seconds, parts.milliseconds);
  } else {
    date.setFullYear(parts.year, parts.month, parts.day);
    date.setHours(parts.hours, parts.minutes, parts.seconds, parts.milliseconds);
  }
  return date;
};

/** Number of days in a month (`month` is 0-11). */
export const monthLength = (year: number, month: number): number =>
  fromParts(
    { year, month: month + 1, day: 0, hours: 0, minutes: 0, seconds: 0, milliseconds: 0 },
    true,
  ).getUTCDate();
