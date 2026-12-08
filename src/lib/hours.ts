export type OpeningHours = { label: string; days: number[]; opens: string; closes: string };

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const toMinutes = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

export const formatTime = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
};

export const schemaDays = (days: number[]) => days.map((d) => DAY_NAMES[d]);

/** Open/closed status in the business's own time zone, whatever the visitor's zone is. */
export function openStatus(hours: OpeningHours[], timeZone: string, now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '0';
  const day = SHORT.indexOf(get('weekday'));
  const mins = (Number(get('hour')) % 24) * 60 + Number(get('minute'));

  const today = hours.find((h) => h.days.includes(day));
  if (today && mins >= toMinutes(today.opens) && mins < toMinutes(today.closes)) {
    return { open: true, text: `Open now · closes ${formatTime(today.closes)}` };
  }
  for (let i = 0; i < 7; i++) {
    const d = (day + i) % 7;
    const h = hours.find((x) => x.days.includes(d));
    if (!h || (i === 0 && mins >= toMinutes(h.opens))) continue;
    const when = i === 0 ? 'today' : i === 1 ? 'tomorrow' : DAY_NAMES[d];
    return { open: false, text: `Closed now · opens ${when} at ${formatTime(h.opens)}` };
  }
  return { open: false, text: 'Closed now' };
}
