import { fireEvent, render, screen, waitFor, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PetitionForm } from './petition-form';
afterEach(() => { cleanup(); vi.unstubAllEnvs(); vi.unstubAllGlobals(); });
describe('Entrega de peticiones', () => {
  it('conserva el texto al fallar la recepción', async () => {
    vi.stubEnv('VITE_NETLIFY_FORMS_ENABLED', 'true'); vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('', { status: 500 })));
    render(<PetitionForm />); fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Una petición de prueba' } });
    fireEvent.click(screen.getByRole('button', { name: 'ENTREGAR MI PETICIÓN' }));
    await waitFor(() => expect(screen.getByRole('alert')).toBeInTheDocument());
    expect(screen.getByRole('textbox')).toHaveValue('Una petición de prueba');
  });
  it('evita solicitudes duplicadas mientras procesa', async () => {
    vi.stubEnv('VITE_NETLIFY_FORMS_ENABLED', 'true'); const request = vi.fn(() => new Promise<Response>(() => {})); vi.stubGlobal('fetch', request);
    render(<PetitionForm />); const text = screen.getByRole('textbox'); fireEvent.change(text, { target: { value: 'Petición de prueba' } });
    const form = text.closest('form'); if (!form) throw new Error('Falta formulario'); fireEvent.submit(form); fireEvent.submit(form);
    expect(request).toHaveBeenCalledTimes(1);
  });
  it('borra el contenido solo después de confirmación y permite otra petición', async () => {
    vi.stubEnv('VITE_NETLIFY_FORMS_ENABLED', 'true'); vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('', { status: 200 })));
    render(<PetitionForm />); fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Petición privada de prueba' } }); fireEvent.click(screen.getByRole('button', { name: 'ENTREGAR MI PETICIÓN' }));
    await screen.findByRole('button', { name: 'Depositar otra petición' }); expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Depositar otra petición' })); expect(screen.getByRole('textbox')).toHaveValue('');
  });
});
