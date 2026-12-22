import type { APIRoute } from 'astro';
import { z } from 'astro/zod';
import { updateHouseholdEmail } from '../../../../lib/admin/server/repository';
import { json, requireAdmin, sameOrigin } from '../../../../lib/admin/server/auth';

export const prerender = false;
export const PATCH: APIRoute = async (context) => {
	if (!sameOrigin(context.request, context.url)) return json({ error: 'Invalid request origin.' }, 403);
	if (!(await requireAdmin(context))) return json({ error: 'Admin access is required.' }, 401);
	const id = z.uuid().safeParse(context.params.id);
	const body = z.object({ primaryEmail: z.string().trim().pipe(z.email()) }).safeParse(await context.request.json().catch(() => null));
	if (!id.success || !body.success) return json({ error: 'Enter a valid email address.' }, 400);
	try { await updateHouseholdEmail(id.data, body.data.primaryEmail); return json({ ok: true }); }
	catch (error) {
		console.error('Unable to update household email', error);
		if (typeof error === 'object' && error !== null && 'code' in error && error.code === '23505') return json({ error: 'This email address already belongs to another household.' }, 409);
		return json({ error: 'Unable to update this household email.' }, 400);
	}
};
