export const honeymoonPlans = '';

export const experiences = [
  { title: 'Dinner for Two', description: 'A special evening together', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80', alt: 'A table set for dinner' },
  { title: 'A Little Adventure', description: 'Excursions and new experiences', image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80', alt: 'A scenic mountain landscape' },
  { title: 'Somewhere Special to Stay', description: 'A memorable night away', image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80', alt: 'A welcoming place to stay' },
  { title: 'A Toast to Married Life', description: 'A drink or two along the way', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80', alt: 'Cocktails ready for a toast' },
];

// Public labels only. Account information is supplied by the protected registry API.
export const currencies = [
  { code: 'GBP', name: 'British Pounds', method: 'Bank transfer', fields: [{ key: 'accountName', label: 'Account name' }, { key: 'sortCode', label: 'Sort code' }, { key: 'accountNumber', label: 'Account number' }] },
  { code: 'USD', name: 'US Dollars', method: 'Venmo', fields: [{ key: 'username', label: 'Venmo username' }] },
  { code: 'NZD', name: 'New Zealand Dollars', method: 'Bank transfer', fields: [{ key: 'accountName', label: 'Account name' }, { key: 'accountNumber', label: 'Account number' }] },
] as const;

export type CurrencyCode = (typeof currencies)[number]['code'];

export interface RegistryPaymentMethod {
  fields: Record<string, string>;
  url?: string;
}

export type RegistryPaymentMethods = Partial<Record<CurrencyCode, RegistryPaymentMethod>>;

// Set both values once a personal registry is ready, not a service homepage.
export const traditionalRegistry = { enabled: false, url: '' };
