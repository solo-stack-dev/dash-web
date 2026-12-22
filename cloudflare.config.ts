/**
 * Worker config, one complete config per build mode (`vite build --mode <mode>`); nothing is inherited between modes.
 * The adapter sets the Worker entry and the assets itself, writes the result to `.cloudflare/output/`, and `cf deploy --prebuilt`
 * ships it.
 *
 * Every page is prerendered: the Worker serves static assets, the `/en/…` → `/…` redirects (src/hooks.server.ts) and the
 * contact form submission (src/lib/contact/contact.remote.ts, secret TURNSTILE_SECRET_KEY from `.env.<mode>`, see .env.example).
 */
import { bindings, defineConfig } from 'cf/config';

interface Target {
	/** Worker name; a different name is a different Worker. */
	name: string;
	/** Custom domain in the `dashnut.app` zone; none locally. */
	domain?: string;
}

const targets: Record<'staging' | 'production', Target> = {
	staging: { name: 'dashnut-web-staging', domain: 'staging.dashnut.app' },
	production: { name: 'dashnut-web-production', domain: 'dashnut.app' }
};

// Every other mode (`pnpm dev`, `pnpm preview`, `pnpm analyze`, `cf` commands without `--mode`) is local
const local: Target = { name: 'dashnut-web' };

export default defineConfig(({ mode }) => {
	const target = mode === 'staging' || mode === 'production' ? targets[mode] : local;

	return {
		worker: {
			name: target.name,
			compatibilityDate: '2026-11-08',
			domains: target.domain ? [target.domain] : [],
			// No public *.workers.dev or version/preview URLs, in any environment
			workersDev: false,
			previewUrls: false,
			observability: { enabled: true },
			// Workers Cache only stores responses that set Cache-Control. Its key is the path
			// (not cookies or Accept-Language), which is why i18n uses the URL strategy.
			cache: { enabled: true },
			// Secrets are not listed here: `cf deploy --secrets-file` uploads every key of `.env.<mode>` (validated in src/env.ts)
			env: {
				// Contact form mails (src/lib/contact/deliver.server.ts) via Cloudflare Email Sending, the same sender and recipient as
				// the solo-stack.dev form (solo-stack.dev is onboarded in this account). Pinned sender and recipient; business@ is
				// forwarded to the owner's inbox by Email Routing. Locally the binding is simulated (mail printed to the console,
				// nothing sent).
				CONTACT_MAIL: bindings.sendEmail({
					destinationAddress: 'business@solo-stack.dev',
					allowedSenderAddresses: ['contact@solo-stack.dev']
				})
			}
		}
	};
});
