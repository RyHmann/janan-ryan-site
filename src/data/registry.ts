// Payment details are public page content. Keep placeholders until an appropriate
// server-side access control is in place for real account information.
export const honeymoonPlans = '';

export const experiences = [
  { title: 'Dinner for Two', description: 'A special evening together', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80', alt: 'A table set for dinner' },
  { title: 'A Little Adventure', description: 'Excursions and new experiences', image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80', alt: 'A scenic mountain landscape' },
  { title: 'Somewhere Special to Stay', description: 'A memorable night away', image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80', alt: 'A welcoming place to stay' },
  { title: 'A Toast to Married Life', description: 'A drink or two along the way', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80', alt: 'Cocktails ready for a toast' },
];

export const currencies = [
  { code: 'GBP', name: 'British Pounds', holder: 'Janan', details: [{ label: 'Account name', value: '' }, { label: 'Sort code', value: '' }, { label: 'Account number', value: '' }] },
  { code: 'USD', name: 'US Dollars', holder: 'Ryan', details: [{ label: 'Payment method', value: '' }, { label: 'Payment details', value: '' }] },
  { code: 'NZD', name: 'New Zealand Dollars', holder: 'Our joint account', details: [{ label: 'Account name', value: '' }, { label: 'Account number', value: '' }] },
];

// Set both values once a personal registry is ready, not a service homepage.
export const traditionalRegistry = { enabled: false, url: '' };
