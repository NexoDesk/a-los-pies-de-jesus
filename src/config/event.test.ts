import { describe, expect, it } from 'vitest';
import { eventConfig, eventState, zonedInstant, countdownUnits } from './event';
describe('Horario de Riverside', () => {
  it('usa el sábado 19 de diciembre de 2026 confirmado', () => { expect(eventConfig.date).toBe('2026-12-19'); expect(new Date(`${eventConfig.date}T12:00:00Z`).getUTCDay()).toBe(6); });
  it('inicia a las 16:00 de Kansas City sin depender del dispositivo', () => { expect(new Date(zonedInstant('2026-12-19', '16:00', 'America/Chicago')).toISOString()).toBe('2026-12-19T22:00:00.000Z'); });
  it('recibe peticiones antes de las 16:00', () => { expect(eventState(Date.parse('2026-12-19T21:59:59Z')).phase).toBe('before'); });
  it('cambia a la fase de reunión exactamente a las 16:00', () => { expect(eventState(Date.parse('2026-12-19T22:00:00Z'))).toEqual({ phase: 'gathering', remaining: 7200000 }); });
  it('continúa recibiendo hasta las 18:00', () => { expect(eventState(Date.parse('2026-12-19T23:59:59Z')).phase).toBe('gathering'); });
  it('cierra el formulario exactamente a las 18:00', () => { expect(eventState(Date.parse('2026-12-20T00:00:00Z'))).toEqual({ phase: 'prayer', remaining: 0 }); });
  it('no inventa una cuenta regresiva cuando no hay fecha', () => { expect(eventState(Date.now(), { ...eventConfig, date: null })).toEqual({ phase: 'unconfirmed', remaining: null }); });
  it('no inventa una cuenta regresiva cuando no hay zona horaria', () => { expect(eventState(Date.now(), { ...eventConfig, timeZone: null })).toEqual({ phase: 'unconfirmed', remaining: null }); });
  it('conecta el contador a Netlify solo con la bandera de despliegue', () => { expect(eventConfig.petitionCount.endpoint).toBe('/.netlify/functions/petition-count'); });
  it('descompone la cuenta sin valores negativos', () => { expect(countdownUnits(90061000)).toEqual({ days: 1, hours: 1, minutes: 1, seconds: 1 }); expect(countdownUnits(-1)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 }); });
});
