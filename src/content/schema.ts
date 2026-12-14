// Dane strukturalne (JSON-LD) dla całej strony. Bez VideoObject: filmy nie są osadzone (decyzja z briefu Materiałów).
import { site } from './site';

const ORIGIN = 'https://climbkuba.pl';
const abs = (p: string) => (p.startsWith('http') ? p : ORIGIN + p);
export const PERSON_ID = `${ORIGIN}/#jakub-urbanczyk`;
export const BIZ_ID = `${ORIGIN}/#climbkuba`;

export const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Jakub Urbańczyk',
  jobTitle: 'Fizjoterapeuta i trener przygotowania motorycznego',
  url: `${ORIGIN}/o-mnie/`,
  sameAs: [site.instagram, site.youtube, 'https://www.facebook.com/profile.php?id=61578811006865'],
};

/** Strona główna: fizjoterapia w Katowicach i online.
 *  Decyzja właściciela (16.11.2026): bez ulicy i bez wizytówki Google; obszar działania Katowice + praca online. */
export const business = {
  '@context': 'https://schema.org',
  '@type': 'Physiotherapy',
  '@id': BIZ_ID,
  name: 'ClimbKuba – Jakub Urbańczyk',
  description: 'Fizjoterapia barku i urazów wspinaczkowych, konsultacje fizjoterapeutyczne i treningowe. Katowice i online.',
  url: `${ORIGIN}/`,
  image: `${ORIGIN}/img/portret-cale-1080.webp`,
  telephone: '+48609001436',
  email: 'climbkuba@gmail.com',
  priceRange: '220–400 zł',
  address: { '@type': 'PostalAddress', addressLocality: 'Katowice', addressRegion: 'śląskie', addressCountry: 'PL' },
  areaServed: [{ '@type': 'City', name: 'Katowice' }, { '@type': 'Country', name: 'Polska' }],
  availableChannel: [
    { '@type': 'ServiceChannel', name: 'Konsultacje stacjonarne', serviceLocation: { '@type': 'Place', name: 'Katowice: Altus Fitness, Limbo Bouldering, Blo', address: { '@type': 'PostalAddress', addressLocality: 'Katowice', addressCountry: 'PL' } } },
    { '@type': 'ServiceChannel', name: 'Konsultacje online', serviceUrl: `${ORIGIN}/fizjoterapia/`, availableLanguage: 'pl' },
  ],
  founder: person,
  sameAs: person.sameAs,
};

export const breadcrumbs = (items: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.url) })),
});

export const faqPage = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.filter((x) => x.q && x.a).map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

export const article = (o: { type: 'MedicalWebPage' | 'Article' | 'CollectionPage' | 'WebPage'; url: string; headline: string; description: string; image?: string; date: string }) => ({
  '@context': 'https://schema.org',
  '@type': o.type,
  '@id': abs(o.url) + '#strona',
  url: abs(o.url),
  mainEntityOfPage: abs(o.url),
  headline: o.headline,
  name: o.headline,
  description: o.description,
  inLanguage: 'pl-PL',
  ...(o.image ? { image: abs(o.image) } : {}),
  datePublished: o.date,
  dateModified: o.date,
  ...(o.type === 'MedicalWebPage' ? { lastReviewed: o.date, reviewedBy: { '@id': PERSON_ID } } : {}),
  author: person,
  publisher: { '@type': 'Organization', '@id': BIZ_ID, name: 'ClimbKuba', url: `${ORIGIN}/` },
});
