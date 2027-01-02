import type { APIRoute } from 'astro';
import { getRegistryPaymentMethods } from '../../lib/registry/server/payment-details';
import { readAuthenticatedGuestSession } from '../../lib/rsvp/server/guest-access';

export const prerender = false;

function json(body: unknown, status = 200): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			'content-type': 'application/json; charset=utf-8',
			'cache-control': 'private, no-store',
			'referrer-policy': 'no-referrer',
			'x-content-type-options': 'nosniff',
		},
	});
}

export const GET: APIRoute = async ({ cookies }) => {
	try {
		const session = await readAuthenticatedGuestSession(cookies);
		if (!session) return json({ error: 'Guest invitation access is required.' }, 401);

		return json({ methods: getRegistryPaymentMethods() });
	} catch (error) {
		console.error('Unable to load registry payment details', error);
		return json({ error: 'Payment details are temporarily unavailable.' }, 503);
	}
};
