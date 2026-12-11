import landscape from '@/assets/belen.webp.asset.json';
import portableLandscape from '@/assets/belen-export.webp';
export function Atmosphere({ projection = false }: { projection?: boolean }) {
  return <div className={`atmosphere ${projection ? 'atmosphere-projection' : ''}`} aria-hidden="true">
    <img src={import.meta.env['VITE_NETLIFY_EXPORT'] === 'true' ? portableLandscape : landscape.url} alt="" fetchPriority="high" />
    <div className="atmosphere-shade" />
    <div className="golden-dust">{Array.from({ length: 14 }, (_, i) => <i key={i} />)}</div>
  </div>;
}
export function StarMark({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M20 2L23 16L37 20L23 24L20 38L17 24L3 20L17 16L20 2Z" fill="currentColor"/><path d="M8 8L15 15M25 25L32 32M32 8L25 15M15 25L8 32" stroke="currentColor" strokeWidth=".6"/></svg>;
}
