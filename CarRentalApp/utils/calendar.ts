    export function getCalendarDays(
  month: number,
  year: number
) {
  const firstDay = new Date(
    year,
    month,
    1
  ).getDay();

  const daysInMonth = new Date(
    year,
    month + 1,
    0
  ).getDate();

  const result: number[] = [];

  for (let i = 0; i < firstDay; i++) {
    result.push(0);
  }

  for (
    let i = 1;
    i <= daysInMonth;
    i++
  ) {
    result.push(i);
  }

  return result;
}