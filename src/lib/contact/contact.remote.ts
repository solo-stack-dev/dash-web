/* oxlint-disable no-console -- server logs end up in Workers Logs (observability), the only place to see form failures */
import { error, invalid } from '@sveltejs/kit';
import { form, getRequestEvent } from '$app/server';
import { deliverContactMessage } from './deliver.server.ts';
import { ContactSchema } from './schema.ts';
import { TurnstileNotConfiguredError, verifyTurnstile } from './turnstile.server.ts';

/**
 * /contact form, runs in the Worker (`/_app/remote/…`), the only part of the site that is not prerendered; needs JS, as
 * Turnstile does anyway. Issue codes as in `ContactSchema` (`turnstile` = rejected token). A filled honeypot gets the normal
 * success answer and the message is dropped.
 */
export const sendContact = form(ContactSchema, async ({ website, turnstile, ...message }, issue) => {
	if (website) return { sent: true } as const;

	const { url, getClientAddress } = getRequestEvent();
	let verified: boolean;
	try {
		verified = await verifyTurnstile(turnstile, { ip: getClientAddress(), hostname: url.hostname });
	} catch (cause) {
		console.error(cause instanceof TurnstileNotConfiguredError ? cause.message : 'Turnstile siteverify failed', cause);
		error(503, 'Contact form unavailable');
	}
	if (!verified) invalid(issue.turnstile('turnstile'));

	try {
		await deliverContactMessage(message);
	} catch (cause) {
		// Privacy policy: a failed mail logs a technical error code and an operation id, never the name, email, topic or
		// message (nor the error's own text, which may quote an address). The visitor is asked to send again or to email.
		console.error('Contact mail failed', { operationId: crypto.randomUUID(), code: errorCode(cause) });
		error(503, 'Contact form unavailable');
	}
	return { sent: true } as const;
});

/** The `code` of an Email Sending error (`E_…`), else the error's class name: no free text. */
function errorCode(cause: unknown): string {
	if (!(cause instanceof Error)) return 'unknown';
	const code: unknown = (cause as Error & { code?: unknown }).code;
	return typeof code === 'string' && /^\w{1,64}$/.test(code) ? code : cause.name;
}
