import { useRef, useState, type FormEvent } from 'react';
import { Check, Heart, LoaderCircle, LockKeyhole, ArrowRight, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { petitionSchema, submitPetition } from '@/lib/petitions';
import { StarMark } from './atmosphere';
export function PetitionForm() {
  const [petition, setPetition] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const submitting = useRef(false);
  const textArea = useRef<HTMLTextAreaElement>(null);
  const enabled = import.meta.env['VITE_NETLIFY_FORMS_ENABLED'] === 'true';
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const parsed = petitionSchema.safeParse(petition);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? 'Revisa tu petición.'); setStatus('error'); textArea.current?.focus(); return; }
    submitting.current = true; setStatus('sending'); setError('');
    try { await submitPetition(parsed.data, honeypot, enabled); setPetition(''); setStatus('success'); }
    catch (cause) { setError(cause instanceof Error ? cause.message : 'No pudimos entregar tu petición. Por favor, vuelve a intentarlo.'); setStatus('error'); }
    finally { submitting.current = false; }
  }
  if (status === 'success') return <div className="petition-success" role="status">
    <div className="success-symbol"><Check size={30} /></div><span className="eyebrow">EN SUS MANOS</span>
    <h2>Tu petición ha sido depositada.</h2><p>Tu petición permanecerá privada, será presentada en oración junto a toda nuestra iglesia y será quemada durante el evento.</p>
    <strong>Dios conoce tu corazón.</strong><blockquote>«Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros».<cite>1 Pedro 5:7</cite></blockquote>
    <Button variant="prayerOutline" onClick={() => { setStatus('idle'); setError(''); setHoneypot(''); }}>Depositar otra petición <ArrowRight /></Button>
  </div>;
  return <div className="petition-inner"><div className="section-heading"><StarMark className="section-star" /><span className="eyebrow">UN MOMENTO ENTRE TÚ Y DIOS</span><h2>¿Qué guarda tu corazón?</h2><p>Escribe aquello por lo que deseas que oremos.<br className="desktop-break" /> No necesitas decirnos quién eres. Dios conoce tu corazón.</p></div>
    <form name="peticiones" method="POST" onSubmit={submit} noValidate>
      <input type="hidden" name="form-name" value="peticiones" />
      <div className="honeypot" aria-hidden="true"><label>No completar este campo<input name="bot-field" tabIndex={-1} autoComplete="off" value={honeypot} onChange={e => setHoneypot(e.target.value)} /></label></div>
      <div className={`prayer-field ${status === 'error' ? 'prayer-field-error' : ''}`}><label htmlFor="peticion" className="sr-only">Tu petición de oración</label>
        <textarea ref={textArea} id="peticion" name="peticion" placeholder="Señor, hoy quiero poner en tus manos..." required maxLength={3000} value={petition} disabled={status === 'sending'} aria-invalid={Boolean(error)} aria-describedby="petition-guidance petition-error" onChange={e => { setPetition(e.target.value); if (error) { setError(''); setStatus('idle'); } }} />
        <span className="character-count">{petition.length} / 3000</span></div>
      <p className="privacy-line"><LockKeyhole size={14} /><span>Todas las peticiones son privadas. No solicitamos tu identidad, no se publicarán y serán quemadas en el evento.</span></p>
      <p className="petition-guidance" id="petition-guidance">Evita incluir nombres completos u otros datos que puedan identificarte a ti o a otras personas.</p>
      {error && <p className="petition-error" id="petition-error" role="alert">{error}</p>}
      <Button type="submit" variant="prayer" size="lg" className="submit-prayer" disabled={status === 'sending'}>{status === 'sending' ? <LoaderCircle className="animate-spin" /> : status === 'error' ? <RotateCcw /> : <Heart />}{status === 'sending' ? 'ENTREGANDO TU PETICIÓN...' : status === 'error' ? 'VOLVER A INTENTAR' : 'ENTREGAR MI PETICIÓN'}{status !== 'sending' && <ArrowRight />}</Button>
      <p className="form-footnote">Un acto de fe. Una carga en Sus manos.</p>
      {!enabled && <p className="preview-notice">Vista previa · Las peticiones se recibirán cuando el sitio esté desplegado en Netlify y la detección de formularios esté activada.</p>}
    </form>
  </div>;
}
