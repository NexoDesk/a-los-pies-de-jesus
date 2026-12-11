const API_ROOT = 'https://api.netlify.com/api/v1';

async function netlifyRequest(path, token) {
  const response = await fetch(`${API_ROOT}${path}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Netlify API responded with ${response.status}`);
  }

  return response;
}

export async function getPetitionCount(env = process.env) {
  const token = env.NETLIFY_ACCESS_TOKEN || env.NETLIFY_API_TOKEN;
  const siteId = env.NETLIFY_SITE_ID || env.SITE_ID;

  if (!token) throw new Error('Falta NETLIFY_ACCESS_TOKEN');
  if (!siteId) throw new Error('Falta NETLIFY_SITE_ID');

  let formId = env.NETLIFY_FORMS_FORM_ID;

  if (!formId) {
    const response = await netlifyRequest(`/sites/${encodeURIComponent(siteId)}/forms`, token);
    const forms = await response.json();
    if (!Array.isArray(forms)) throw new Error('Respuesta de formularios inválida');
    const form = forms.find((item) => item.name === 'peticiones');
    if (!form?.id) throw new Error('No se encontró el formulario peticiones');
    formId = String(form.id);
  }

  let page = 1;
  let count = 0;

  while (true) {
    const response = await netlifyRequest(
      `/sites/${encodeURIComponent(siteId)}/forms/${encodeURIComponent(formId)}/submissions?per_page=100&page=${page}`,
      token,
    );
    const submissions = await response.json();
    if (!Array.isArray(submissions) || submissions.length === 0) break;

    count += submissions.length;
    if (submissions.length < 100) break;
    page += 1;
  }

  return count;
}

export default async function handler() {
  try {
    const count = await getPetitionCount();
    return new Response(JSON.stringify({ count }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'private, max-age=30',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'El contador no está disponible' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  }
}
