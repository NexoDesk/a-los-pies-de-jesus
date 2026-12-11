import { useEffect, useState } from 'react';
import { countdownUnits, eventState, eventConfig } from '@/config/event';
export function useEventClock() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const timer = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(timer); }, []);
  return now === null ? { phase: 'unconfirmed' as const, remaining: null } : eventState(now);
}
export function EventCountdown({ clock, projection = false }: { clock: ReturnType<typeof useEventClock>; projection?: boolean }) {
  if (clock.phase === 'prayer') return <div className="prayer-moment"><span className="eyebrow">ES MOMENTO DE ORAR</span><p>Una iglesia. Una oración. Una esperanza. Jesús.</p></div>;
  const units = clock.remaining === null ? null : countdownUnits(clock.remaining);
  return <section className={`event-countdown ${projection ? 'countdown-projection' : ''}`} aria-label="Cuenta regresiva del evento">
    <p className="countdown-caption">{clock.phase === 'gathering' ? 'UNA IGLESIA UNIDA EN ORACIÓN' : 'NOS REUNIREMOS EN FE Y ESPERANZA'}</p>
    {units ? <div className="countdown-numbers">{Object.entries(units).filter(([key, value]) => key !== 'days' || value > 0).map(([key, value], i) => <div className="countdown-part" key={key}>{i > 0 && <span className="countdown-colon">:</span>}<span className="countdown-value">{String(value).padStart(2, '0')}</span><span className="countdown-label">{{ days: 'DÍAS', hours: 'HORAS', minutes: 'MINUTOS', seconds: 'SEGUNDOS' }[key]}</span></div>)}</div> : <p className="event-pending">{eventConfig.date ? 'Sábado 19 de diciembre · 4:00 p. m.' : 'Fecha del encuentro por confirmar'}</p>}
    <p className="countdown-note">{clock.phase === 'gathering' ? 'Hasta nuestro momento especial de oración · 6:00 p. m.' : 'Sábado 19 de diciembre · 4:00 p. m. · Kansas City'}</p>
  </section>;
}
export function PetitionCount() {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    if (!eventConfig.petitionCount.enabled) return;
    const controller = new AbortController();
    async function load() {
      try { const response = await fetch(eventConfig.petitionCount.endpoint, { signal: controller.signal }); if (!response.ok) return;
        const result: unknown = await response.json();
        if (typeof result === 'object' && result !== null && 'count' in result && Number.isSafeInteger(result.count) && typeof result.count === 'number' && result.count >= 0) setCount(result.count);
      } catch { /* El contador opcional no impide la experiencia principal. */ }
    }
    void load(); const timer = window.setInterval(() => void load(), 60000);
    return () => { controller.abort(); window.clearInterval(timer); };
  }, []);
  if (!eventConfig.petitionCount.enabled || count === null) return null;
  return <div className="petition-count"><strong>{count}</strong><span>Peticiones depositadas</span><p>Una iglesia unida en oración.</p></div>;
}
