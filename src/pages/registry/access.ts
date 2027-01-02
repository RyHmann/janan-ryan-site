import type { APIRoute } from 'astro';
import { acceptGuestInvitation } from '../../lib/rsvp/server/guest-access';

export const prerender = false;

export const GET: APIRoute = ({ request, cookies }) => acceptGuestInvitation(request, cookies, '/registry');
