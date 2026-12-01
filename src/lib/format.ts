function pad(n: number) {
  return String(n).padStart(2, "0");
}

function dayDiff(date: Date, now = new Date()) {
  const start = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  return Math.round((start(date) - start(now)) / 86_400_000);
}

/** 만날 시간: "오늘 21:00", "내일 12:30", "12/5 18:00" */
export function formatMeetTime(date: Date): string {
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  const diff = dayDiff(date);
  if (diff === 0) return `오늘 ${time}`;
  if (diff === 1) return `내일 ${time}`;
  return `${date.getMonth() + 1}/${date.getDate()} ${time}`;
}

/** 채팅 시간: 오늘이면 "21:03", 아니면 "12/5" */
export function formatChatTime(date: Date): string {
  if (dayDiff(date) === 0)
    return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  return `${date.getMonth() + 1}/${date.getDate()}`;
}
