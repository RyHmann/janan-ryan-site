import type { AstroCookies } from 'astro';
import { sha256Hex } from './crypto';
import { findActiveInvitation, isInvitationSessionActive } from './repository';
import { clearSessionCookie, createSessionToken, readRsvpSession, setSessionCookie } from './session';

export async function readAuthenticatedGuestSession(cookies: AstroCookies) {
	const session = await readRsvpSession(cookies);
	if (!session) return null;

	if (!(await isInvitationSessionActive(session.invitationId, session.householdId))) {
		clearSessionCookie(cookies);
		return null;
	}
	return session;
}

type GuestDestination = '/' | '/rsvp' | '/registry';

function guestRedirect(request: Request, destination: GuestDestination, reason?: 'invalid' | 'unavailable'): Response {
	const url = new URL(destination, request.url);
	if (reason) url.searchParams.set('access', reason);
	return new Response(null, {
		status: 303,
		headers: {
			location: url.toString(),
			'cache-control': 'no-store',
			'referrer-policy': 'no-referrer',
		},
	});
}

export async function acceptGuestInvitation(
	request: Request,
	cookies: AstroCookies,
	destination: GuestDestination,
): Promise<Response> {
	const token = new URL(request.url).searchParams.get('token')?.trim();
	if (!token || token.length < 32 || token.length > 200) {
		return guestRedirect(request, destination, 'invalid');
	}

	try {
		const invitation = await findActiveInvitation(await sha256Hex(token));
		if (!invitation) return guestRedirect(request, destination, 'invalid');

		const session = await createSessionToken(invitation.household_id, invitation.id);
		setSessionCookie(cookies, session.token, session.expiresAt);
		return guestRedirect(request, destination);
	} catch (error) {
		console.error('Unable to accept guest invitation', error);
		return guestRedirect(request, destination, 'unavailable');
	}
}
