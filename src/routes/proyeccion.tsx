import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { Maximize, Minimize } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Button } from '@/components/ui/button';
import { Atmosphere, StarMark } from '@/components/prayer/atmosphere';
import { EventCountdown, PetitionCount, useEventClock } from '@/components/prayer/event-countdown';

export const Route = createFileRoute('/proyeccion')({
  head: () => ({ meta: [
    { title: 'Proyección · La esperanza tiene nombre: Jesús' },
    { name: 'description', content: 'Un espacio de oración para la Iglesia Adventista Riverside. Cuenta regresiva y acceso a las peticiones de oración.' },
    { property: 'og:title', content: 'Proyección · La esperanza tiene nombre: Jesús' },
    { property: 'og:description', content: 'Una iglesia. Una oración. Una esperanza. Jesús.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Projection,
});
function Projection() {
  const clock = useEventClock();
  const [home, setHome] = useState('');
  const [full, setFull] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    setHome(new URL('/', window.location.origin).href);
    const change = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', change);
    return () => document.removeEventListener('fullscreenchange', change);
  }, []);
  async function fullscreen() {
    try { setError(''); if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); }
    catch { setError('La pantalla completa no está disponible en este dispositivo.'); }
  }
  return <main className="projection-page"><div className="projection-screen"><Atmosphere projection />
    <div className="projection-main"><StarMark className="projection-star" /><p className="eyebrow">CELEBRACIÓN NAVIDEÑA · 2026</p><h1>LA ESPERANZA<br />TIENE NOMBRE<em>Jesús</em></h1>
      {clock.phase === 'prayer' ? <div className="projection-prayer"><span className="eyebrow">ES MOMENTO DE ORAR</span><p>Dejemos nuestras cargas en las manos de Dios.</p><small>La recepción de peticiones ha finalizado.</small></div> : <><p className="projection-subtitle">A los pies de Jesús</p><EventCountdown clock={clock} projection /><PetitionCount /></>}
    </div>
    {clock.phase !== 'prayer' && home && <aside className="projection-qr"><div className="qr-paper"><QRCodeSVG value={home} size={164} level="M" title="Escanea para depositar tu petición de oración" /></div><p>Escanea y deposita<br />tu petición de oración</p><span>Sin nombres. Solo fe.</span></aside>}
    <div className="projection-bottom">UNA IGLESIA. UNA ORACIÓN. UNA ESPERANZA.</div>
    <Button variant="ghost" size="icon" className="fullscreen-control" title={full ? 'Salir de pantalla completa' : 'Activar pantalla completa'} aria-label={full ? 'Salir de pantalla completa' : 'Activar pantalla completa'} onClick={fullscreen}>{full ? <Minimize /> : <Maximize />}</Button>
    {error && <p className="fullscreen-error" role="alert">{error}</p>}
  </div></main>;
}