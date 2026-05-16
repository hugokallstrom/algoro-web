export async function onRequestPost({ request, env }) {
  try {
    const { email } = await request.json();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ error: 'Invalid email' }, 400);
    }

    await env.DB.prepare(
      'INSERT OR IGNORE INTO waitlist (email, signed_up_at) VALUES (?, ?)'
    ).bind(email.toLowerCase().trim(), new Date().toISOString()).run();

    return json({ ok: true });
  } catch {
    return json({ error: 'Server error' }, 500);
  }
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
