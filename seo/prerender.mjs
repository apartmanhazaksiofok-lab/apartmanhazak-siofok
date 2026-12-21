// Build-time SEO: a honlap tartalmát (apartmanok, GY.I.K., elérhetőség) statikus HTML-ként,
// strukturált adatként (JSON-LD) és llms.txt-ként is kiírja, hogy a Google és az AI keresők
// JavaScript futtatása nélkül is lássák. Az adatok ugyanabból a forrásból jönnek, mint az oldal,
// így a GY.I.K. vagy az apartmanok módosítása automatikusan ide is bekerül.
import { build } from 'rolldown';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SITE = 'https://mirodalisiofok.hu';
const PHONE = '+36 70 540 1107';
const EMAIL = 'apartmanhazaksiofok@gmail.com';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

async function loadData() {
  const out = path.join(root, 'node_modules/.cache/seo-data.mjs');
  await build({
    input: path.join(root, 'seo/entry.jsx'),
    external: ['react', 'react-dom', 'react/jsx-runtime'],
    platform: 'node',
    output: { file: out, format: 'esm' },
    logLevel: 'silent',
  });
  return import(pathToFileURL(out).href + '?t=' + Date.now());
}

const HOUSES = {
  miro: { street: 'Szent László utca 119', geoName: 'Miro Ház', ntak: 'EG19023010', beach: 150 },
  dali: { street: 'Szent László utca 150', geoName: 'Dali Ház', ntak: 'EG19023027', beach: 200 },
};

function build_(d) {
  const hu = d.T.hu;
  const faq = d.faqItems('hu', hu.booking);
  const faqEn = d.faqItems('en', d.T.en.booking);
  const plain = (s) => s.replace(/\n/g, ' ');

  const lodging = Object.entries(HOUSES).map(([key, h]) => {
    const house = d.APARTMENTS[key];
    const meta = d.REVIEWS_META[key];
    return {
      '@type': 'LodgingBusiness',
      '@id': `${SITE}/#${key}`,
      name: `${house.name} – apARTmanházak Siófok`,
      description: `${house.description} ${house.distance}.`,
      url: `${SITE}/#${key}`,
      telephone: PHONE,
      email: EMAIL,
      image: `${SITE}/img/${key}/${key}-kulso.webp`,
      priceRange: `${house.priceFrom}-tól`,
      address: { '@type': 'PostalAddress', streetAddress: h.street, addressLocality: 'Siófok', postalCode: '8600', addressRegion: 'Somogy', addressCountry: 'HU' },
      checkinTime: '15:00',
      checkoutTime: '11:00',
      petsAllowed: true,
      numberOfRooms: house.apartments.length,
      amenityFeature: [...new Set([...house.features, 'WiFi', 'Klíma', 'Okos TV', 'Felszerelt konyha'])].map((n) => ({ '@type': 'LocationFeatureSpecification', name: n, value: true })),
      containsPlace: house.apartments.map((a) => ({ '@type': 'Accommodation', name: a.name, description: [a.beds, a.floor, a.amenities.join(', ')].filter(Boolean).join(' · ') })),
      aggregateRating: { '@type': 'AggregateRating', ratingValue: meta.score, bestRating: 10, ratingCount: parseInt(meta.count.hu, 10) },
      identifier: { '@type': 'PropertyValue', name: 'NTAK', value: h.ntak },
      parentOrganization: { '@type': 'Organization', name: 'Telmat Kft.' },
    };
  });

  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'apARTmanházak Siófok – Miro & Dali', inLanguage: ['hu', 'en', 'de', 'pl', 'sk'] },
      ...lodging,
      { '@type': 'FAQPage', '@id': `${SITE}/#faq`, inLanguage: 'hu', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })) },
    ],
  };

  const aptList = (key) => d.APARTMENTS[key].apartments.map((a) =>
    `<li><strong>${esc(a.name)}</strong> – ${esc(a.beds)}${a.floor ? ' · ' + esc(a.floor) : ''}. Felszereltség: ${esc(a.amenities.join(', '))}.${a.notice ? ' ' + esc(a.notice.hu.replace(/^\S+\s/, '')) : ''}</li>`).join('');

  const staticHtml = `
<div class="seo-static" style="max-width:860px;margin:0 auto;padding:110px 24px 40px;font-family:Georgia,serif;color:#1a2a3a;line-height:1.6">
  <h1>apARTmanházak Siófok – Miro &amp; Dali</h1>
  <p>${esc(hu.hero.title)} ${esc(hu.hero.sub)}. ${esc(hu.hero.desc.replace(/\n/g, ' '))}</p>
  <p>${esc(hu.home.intro.replace(/\n/g, ' '))}</p>
  ${Object.entries(HOUSES).map(([key, h]) => `
  <section>
    <h2>${esc(d.APARTMENTS[key].name)} – ${esc(d.APARTMENTS[key].distance)}</h2>
    <p>${esc(d.APARTMENTS[key].description)} Cím: 8600 Siófok, ${esc(h.street)}. Ár: ${esc(d.APARTMENTS[key].priceFrom)}-tól. NTAK: ${h.ntak}.</p>
    <ul>${aptList(key)}</ul>
  </section>`).join('')}
  <section>
    <h2>Foglalási feltételek</h2>
    <ul>
      <li>${esc(hu.booking.preseason)}: ${esc(hu.booking.preseasonDesc)}</li>
      <li>${esc(hu.booking.highseason)}: ${esc(hu.booking.highseasonDesc)}</li>
      <li>${esc(hu.booking.postseason)}: ${esc(hu.booking.postseasonDesc)}</li>
      <li>${esc(hu.booking.cancel)}: ${esc(hu.booking.cancelDesc)}</li>
      <li>${esc(hu.booking.ifa)}: ${esc(hu.booking.ifaDesc)}</li>
    </ul>
  </section>
  <section>
    <h2>Gyakran Ismételt Kérdések</h2>
    ${faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(plain(f.a))}</p>`).join('')}
  </section>
  <section lang="en">
    <h2>Frequently Asked Questions (English)</h2>
    ${faqEn.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(plain(f.a))}</p>`).join('')}
  </section>
  <section>
    <h2>Kapcsolat</h2>
    <p>Telefon: ${PHONE} · E-mail: ${EMAIL} · Telmat Kft.</p>
  </section>
</div>`;

  const llms = `# apARTmanházak Siófok – Miro & Dali

> Two artistic apartment houses (8 self-catering apartments) in Siófok, Lake Balaton, Hungary, on the Aranypart (Golden Shore), 150–200 m from the free public beach. Operated by Telmat Kft. Website: ${SITE}

- Phone: ${PHONE} (Hungarian, English, German)
- E-mail: ${EMAIL}
- Addresses: Miro Ház – 8600 Siófok, Szent László utca 119 (NTAK ${HOUSES.miro.ntak}); Dali Ház – 8600 Siófok, Szent László utca 150 (NTAK ${HOUSES.dali.ntak})
- Booking.com rating: ${d.REVIEWS_META.miro.score}/10
- Book directly on the website, by phone or e-mail, or via Booking.com, Airbnb and Szallas.hu.

## Apartments

${Object.keys(HOUSES).map((key) => `### ${d.APARTMENTS[key].name} (${d.APARTMENTS[key].distance}, from ${d.APARTMENTS[key].priceFrom})\n${d.APARTMENTS[key].apartments.map((a) => `- ${a.name}: ${a.beds}${a.floor ? ' · ' + a.floor : ''}; ${a.amenities.join(', ')}${a.notice ? '; ' + a.notice.en.replace(/^\S+\s/, '') : ''}`).join('\n')}`).join('\n\n')}

## Equipment in every apartment

${d.EQUIPMENT.en.groups.map((g) => `- ${g.name}: ${g.items.join(', ')}`).join('\n')}

## FAQ

${faqEn.map((f) => `### ${f.q}\n${plain(f.a)}`).join('\n\n')}
`;

  return { jsonld, staticHtml, llms };
}

export default function seoPrerender() {
  let data;
  return {
    name: 'seo-prerender',
    apply: 'build',
    async buildStart() {
      data = build_(await loadData());
    },
    transformIndexHtml(html) {
      return html
        .replace('</head>', `    <script type="application/ld+json">${JSON.stringify(data.jsonld).replace(/</g, '\\u003c')}</script>\n  </head>`)
        .replace('<div id="root"></div>', `<div id="root">${data.staticHtml}</div>`);
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: data.llms });
      const today = new Date().toISOString().slice(0, 10);
      const urls = ['', 'miro-vendeg.html', 'dali-vendeg.html', 'llms.txt'];
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}/${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`,
      });
    },
  };
}

