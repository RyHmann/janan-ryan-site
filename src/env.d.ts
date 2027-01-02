/// <reference types="astro/client" />

interface ImportMetaEnv {
	readonly SUPABASE_URL?: string;
	readonly SUPABASE_SERVICE_ROLE_KEY?: string;
	readonly RSVP_SESSION_SECRET?: string;
	readonly RSVP_SESSION_TTL_DAYS?: string;
	readonly REGISTRY_GBP_ACCOUNT_NAME?: string;
	readonly REGISTRY_GBP_SORT_CODE?: string;
	readonly REGISTRY_GBP_ACCOUNT_NUMBER?: string;
	readonly REGISTRY_NZD_ACCOUNT_NAME?: string;
	readonly REGISTRY_NZD_ACCOUNT_NUMBER?: string;
	readonly REGISTRY_VENMO_USERNAME?: string;
	readonly PUBLIC_SUPABASE_URL?: string;
	readonly PUBLIC_SUPABASE_PUBLISHABLE_KEY?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
