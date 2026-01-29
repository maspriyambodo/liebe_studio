export const generateLocalBusinessJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Photography Portfolio',
  description: 'Professional photography services for personal branding, products, and events.',
  url: 'https://yourdomain.com',
  telephone: '+62-XXX-XXXXXXX', // Replace with actual phone
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Your Street Address',
    addressLocality: 'Your City',
    addressRegion: 'Your Province',
    postalCode: 'Your Postal Code',
    addressCountry: 'ID',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -6.2088, // Jakarta coordinates, replace with actual
    longitude: 106.8456,
  },
  openingHours: 'Mo-Sa 09:00-18:00',
  sameAs: [
    'https://instagram.com/yourhandle', // Replace with actual
  ],
});

export const generateServiceJsonLd = (service: { name: string; description: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.name,
  description: service.description,
  provider: {
    '@type': 'LocalBusiness',
    name: 'Photography Portfolio',
  },
});

export const generateImageObjectJsonLd = (image: { url: string; caption: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'ImageObject',
  contentUrl: image.url,
  caption: image.caption,
  license: 'https://yourdomain.com/license', // Replace with actual
  acquireLicensePage: 'https://yourdomain.com/contact',
});

export const generateBreadcrumbJsonLd = (breadcrumbs: Array<{ name: string; url: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: breadcrumbs.map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.name,
    item: `https://yourdomain.com${crumb.url}`,
  })),
});