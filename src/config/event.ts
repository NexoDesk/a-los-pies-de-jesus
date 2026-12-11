/** Editar aquí la fecha y zona horaria. Las horas son las horas locales de la sede. */
export const eventConfig = {
  date: '2026-12-19',
  timeZone: 'America/Chicago',
  startTime: '16:00',
  prayerTime: '18:00',
  venue: 'Iglesia Adventista Riverside',
  address: '1104 NE Vivion Rd, Kansas City, MO 64118',
  // El contador global permanece desactivado: nunca se inventan cantidades.
  petitionCount: { enabled: false, endpoint: '/.netlify/functions/petition-count' },
} as const;

export type EventPhase = 'unconfirmed' | 'before' | 'gathering' | 'prayer';
export type Schedule = { date: string | null; timeZone: string | null; startTime: string; prayerTime: string };

/** Convierte la hora de la sede a un instante absoluto, independientemente del dispositivo. */
export function zonedInstant(date: string, time: string, timeZone: string): number {
  const parts = `${date}T${time}:00`.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):00$/);
  if (!parts) throw new Error('Fecha u hora del evento no válida');
  const [, y, m, d, h, min] = parts;
  const desired = Date.UTC(Number(y), Number(m) - 1, Number(d), Number(h), Number(min));
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  });
  let result = desired;
  for (let i = 0; i < 3; i++) {
    const values = Object.fromEntries(formatter.formatToParts(new Date(result)).map(p => [p.type, p.value]));
    const represented = Date.UTC(Number(values['year']), Number(values['month']) - 1, Number(values['day']), Number(values['hour']), Number(values['minute']), Number(values['second']));
    result += desired - represented;
  }
  return result;
}

export function eventState(now: number, config: Schedule = eventConfig) {
  if (!config.date || !config.timeZone) return { phase: 'unconfirmed' as EventPhase, remaining: null };
  const start = zonedInstant(config.date, config.startTime, config.timeZone);
  const prayer = zonedInstant(config.date, config.prayerTime, config.timeZone);
  if (now >= prayer) return { phase: 'prayer' as EventPhase, remaining: 0 };
  if (now >= start) return { phase: 'gathering' as EventPhase, remaining: prayer - now };
  return { phase: 'before' as EventPhase, remaining: start - now };
}

export function countdownUnits(milliseconds: number) {
  const seconds = Math.max(0, Math.floor(milliseconds / 1000));
  return { days: Math.floor(seconds / 86400), hours: Math.floor(seconds / 3600) % 24, minutes: Math.floor(seconds / 60) % 60, seconds: seconds % 60 };
}
