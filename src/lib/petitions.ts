import { z } from 'zod';
export const petitionSchema = z.string().trim().min(1, 'Escribe tu petición antes de entregarla.').max(3000, 'Tu petición puede tener hasta 3000 caracteres.');
export function encodePetition(petition: string, honeypot: string) {
  const validated = petitionSchema.parse(petition);
  if (honeypot) throw new Error('No se pudo enviar la petición.');
  return new URLSearchParams({ 'form-name': 'peticiones', 'bot-field': honeypot, peticion: validated }).toString();
}
export async function submitPetition(petition: string, honeypot: string, enabled: boolean, request: typeof fetch = fetch) {
  const body = encodePetition(petition, honeypot);
  if (!enabled) throw new Error('La recepción real estará disponible al desplegar este sitio en Netlify y activar la detección de formularios. Tu texto no se ha enviado.');
  const response = await request('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
  if (!response.ok) throw new Error('No pudimos entregar tu petición. Tu texto se conserva; por favor, vuelve a intentarlo.');
}
