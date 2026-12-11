import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowDown, ArrowUpRight, Heart, MapPin, Monitor, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Atmosphere, StarMark } from '@/components/prayer/atmosphere';
import { EventCountdown, PetitionCount, useEventClock } from '@/components/prayer/event-countdown';
import { PetitionForm } from '@/components/prayer/petition-form';
import { eventConfig } from '@/config/event';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'A los pies de Jesús · La esperanza tiene nombre' },
    { name: 'description', content: 'Deposita tu petición de oración confidencial. Nos reunimos el 19 de diciembre en la Iglesia Adventista Riverside, Kansas City.' },
    { property: 'og:title', content: 'A los pies de Jesús · La esperanza tiene nombre' },
    { property: 'og:description', content: 'Un encuentro de fe y esperanza. Presentemos nuestras cargas delante de Dios como iglesia.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

function Index() {
  const clock = useEventClock();
  const closed = clock.phase === 'prayer';
  function goToPetition() {
    document.getElementById('peticion-section')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
  }
  return <main className="prayer-site">
    <section className="hero-section">
      <Atmosphere />
      <header className="site-header"><Link to="/" className="brand"><StarMark /><span>A los pies de Jesús</span></Link><span className="header-celebration">CELEBRACIÓN NAVIDEÑA <span>2026</span></span><Button asChild variant="ghost" className="projection-link"><Link to="/proyeccion"><Monitor size={15} /><span>Modo proyección</span><ArrowUpRight size={14} /></Link></Button></header>
      <div className="hero-content"><div className="hero-eyebrow"><span /><p>UNA EXPERIENCIA DE FE Y ESPERANZA</p></div>
        <h1><span>LA ESPERANZA</span><span>TIENE NOMBRE</span><em>Jesús</em></h1>
        <div className="hero-divider"><span /><StarMark /><span /></div>
        <h2>A los pies de Jesús</h2>
        <p className="hero-intro">Hay cargas que llevamos en silencio, preocupaciones que nadie conoce y peticiones que solo Dios entiende. Hoy queremos unirnos como iglesia y presentar cada una de ellas delante de Él.</p>
        {!closed && <Button variant="prayer" size="lg" className="hero-cta" onClick={goToPetition}><Heart size={16} />DEPOSITAR MI PETICIÓN<ArrowDown size={16} /></Button>}
        <p className="hero-reassurance"><ShieldCheck size={13} />Todas las peticiones son privadas y serán quemadas en el evento.</p>
      </div>
      <div className="hero-bottom"><div className="venue-details"><MapPin size={17} /><div><span>{eventConfig.venue}</span><small>Kansas City, Missouri</small></div></div><span className="hero-verse">«Venid a mí todos los que estáis trabajados y cargados...»<small>MATEO 11:28</small></span><Button variant="ghost" className="scroll-hint" onClick={goToPetition} aria-label="Ir a la sección de oración"><ArrowDown size={17} /></Button></div>
    </section>
    <div className="event-band"><EventCountdown clock={clock} /><PetitionCount /></div>
    <section id="peticion-section" className="petition-section">
      {closed ? <div className="closed-experience"><StarMark className="section-star" /><span className="eyebrow">ES MOMENTO DE ORAR</span><h2>En las manos de Dios.</h2><p>Hoy presentamos nuestras cargas, nuestras preocupaciones y nuestros anhelos delante de Dios.</p><blockquote>Una iglesia. Una oración. Una esperanza. Jesús.</blockquote><p className="privacy-line">La recepción de peticiones ha finalizado.</p></div> : <PetitionForm />}
    </section>
    <section className="scripture-section"><StarMark /><blockquote>«Echando toda vuestra ansiedad sobre él,<br />porque él tiene cuidado de vosotros».</blockquote><cite>1 PEDRO 5:7</cite></section>
    <footer className="site-footer"><div className="footer-brand"><StarMark /><span>La esperanza tiene nombre. <em>Jesús.</em></span></div><span>{eventConfig.venue}<small>{eventConfig.address}</small></span><Link to="/proyeccion">Modo proyección <ArrowUpRight size={13} /></Link><p>Todas las peticiones son privadas y serán quemadas en el evento. El proveedor de alojamiento puede procesar registros técnicos de conexión.</p></footer>
  </main>;
}
