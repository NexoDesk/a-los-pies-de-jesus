import { describe, expect, it, vi, afterEach } from 'vitest';
import { getPetitionCount } from './petition-count.mjs';

describe('Contador de peticiones de Netlify', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('cuenta las submissions sin exponer su contenido', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify([{ id: 'form-1', name: 'peticiones' }]), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify([
        { id: 'submission-1', data: { peticion: 'Privado uno' } },
        { id: 'submission-2', data: { peticion: 'Privado dos' } },
      ]), { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    const count = await getPetitionCount({
      NETLIFY_ACCESS_TOKEN: 'token-secreto',
      NETLIFY_SITE_ID: 'site-1',
    });

    expect(count).toBe(2);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('rechaza la ejecución sin credenciales privadas', async () => {
    await expect(getPetitionCount({})).rejects.toThrow('NETLIFY_ACCESS_TOKEN');
  });
});
