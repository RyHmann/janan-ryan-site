import type { RegistryPaymentMethod, RegistryPaymentMethods } from '../../../data/registry';

function bankDetails(fields: Record<string, string | undefined>): RegistryPaymentMethod | undefined {
	const values = Object.fromEntries(
		Object.entries(fields).map(([key, value]) => [key, value?.trim() ?? '']),
	);
	if (Object.values(values).some((value) => !value)) return undefined;
	return { fields: values };
}

export function getRegistryPaymentMethods(): RegistryPaymentMethods {
	const username = import.meta.env.REGISTRY_VENMO_USERNAME?.trim().replace(/^@/, '') ?? '';
	return {
		GBP: bankDetails({
			accountName: import.meta.env.REGISTRY_GBP_ACCOUNT_NAME,
			sortCode: import.meta.env.REGISTRY_GBP_SORT_CODE,
			accountNumber: import.meta.env.REGISTRY_GBP_ACCOUNT_NUMBER,
		}),
		USD: /^[a-zA-Z0-9_-]+$/.test(username) ? {
			fields: { username: `@${username}` },
			url: `https://venmo.com/u/${username}`,
		} : undefined,
		NZD: bankDetails({
			accountName: import.meta.env.REGISTRY_NZD_ACCOUNT_NAME,
			accountNumber: import.meta.env.REGISTRY_NZD_ACCOUNT_NUMBER,
		}),
	};
}
