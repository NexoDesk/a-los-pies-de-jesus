import { describe, expect, it, vi } from 'vitest';
import { encodePetition, petitionSchema, submitPetition } from './petitions';
describe('Peticiones confidenciales', () => {
  it('rechaza peticiones vacías o solo espacios', () => { expect(petitionSchema.safeParse('   ').success).toBe(false); });
  it('admite exactamente 3000 caracteres y rechaza 3001', () => { expect(petitionSchema.safeParse('a'.repeat(3000)).success).toBe(true); expect(petitionSchema.safeParse('a'.repeat(3001)).success).toBe(false); });
  it('envía exclusivamente los nombres de campo de Netlify', () => { const body = new URLSearchParams(encodePetition('  Paz & esperanza  ', '')); expect([...body.keys()]).toEqual(['form-name', 'bot-field', 'peticion']); expect(body.get('form-name')).toBe('peticiones'); expect(body.get('peticion')).toBe('Paz & esperanza'); });
  it('bloquea el honeypot', () => { expect(() => encodePetition('Oración', 'spam')).toThrow(); });
  it('no envía ni confirma éxito fuera de Netlify habilitado', async () => { const request = vi.fn(); await expect(submitPetition('Oración', '', false, request)).rejects.toThrow('Netlify'); expect(request).not.toHaveBeenCalled(); });
  it('rechaza una respuesta de servidor fallida', async () => { const request = vi.fn().mockResolvedValue(new Response('', { status: 503 })); await expect(submitPetition('Oración', '', true, request)).rejects.toThrow('Tu texto se conserva'); });
  it('realiza un POST codificado y espera respuesta exitosa', async () => { const request = vi.fn().mockResolvedValue(new Response('', { status: 200 })); await expect(submitPetition('Oración', '', true, request)).resolves.toBeUndefined(); expect(request).toHaveBeenCalledWith('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'form-name=peticiones&bot-field=&peticion=Oraci%C3%B3n' }); });
});
