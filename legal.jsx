/* ─── Impresszum és adatkezelési tájékoztató ───
   A magyar szöveg az irányadó; a többi nyelven az angol változat jelenik meg. */

const COMPANY = {
  name: 'Telmat Kft.',
  seat: '1011 Budapest, Vám utca 1/b, 5. emelet 1.',
  regNo: '01-09-461778',
  taxNo: '12057384-2-41',
  email: 'apartmanhazaksiofok@gmail.com',
  phone: '+36 70 540 1107',
  sites: '8600 Siófok, Szent László utca 119 (Miro Ház) és 150 (Dali Ház)',
};

const HOSTING = 'GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA · https://github.com';

export const LEGAL = {
  hu: {
    footerImpresszum: 'Impresszum',
    footerPrivacy: 'Adatkezelési tájékoztató',
    impresszum: {
      title: 'Impresszum',
      rows: [
        ['Üzemeltető', COMPANY.name],
        ['Székhely', COMPANY.seat],
        ['Cégjegyzékszám', `${COMPANY.regNo} (Fővárosi Törvényszék Cégbírósága)`],
        ['Adószám', COMPANY.taxNo],
        ['E-mail', COMPANY.email],
        ['Telefon', COMPANY.phone],
        ['Szálláshelyek', COMPANY.sites],
        ['NTAK regisztrációs szám', 'Miro Ház: EG19023010 · Dali Ház: EG19023027'],
        ['Tárhelyszolgáltató', HOSTING],
      ],
    },
    privacy: {
      title: 'Adatkezelési tájékoztató',
      updated: 'Hatályos: 2026. december 21.',
      sections: [
        ['Adatkezelő', `${COMPANY.name} (székhely: ${COMPANY.seat}; cégjegyzékszám: ${COMPANY.regNo}; adószám: ${COMPANY.taxNo}; e-mail: ${COMPANY.email}; telefon: ${COMPANY.phone}).`],
        ['Kapcsolatfelvétel és ajánlatkérés', 'Ha a kapcsolati űrlapon, e-mailben, telefonon vagy a chaten keresztül megkeres minket, a nevét, e-mail címét, telefonszámát és üzenetét a kérdés megválaszolása és az ajánlatadás céljából kezeljük (jogalap: az Ön kérésére, szerződéskötést megelőzően tett lépések, GDPR 6. cikk (1) b) pont). Az adatokat a megkeresés lezárását követő 1 évig őrizzük meg, ha nem jön létre foglalás.'],
        ['Foglalás és szállásszolgáltatás', 'Foglaláskor a vendég nevét, elérhetőségeit, a tartózkodás időpontját, a vendégek számát és a fizetési adatokat a szerződés teljesítése céljából kezeljük (GDPR 6. cikk (1) b) pont). A számlázási adatokat a számvitelről szóló 2000. évi C. törvény alapján 8 évig őrizzük meg (jogi kötelezettség, GDPR 6. cikk (1) c) pont).'],
        ['Vendégnyilvántartás és idegenforgalmi adó', 'Jogszabály (a turisztikai térségek fejlesztésének állami feladatairól szóló 2016. évi CLVI. törvény) előírja, hogy érkezéskor a vendégek személyazonosító adatait a VIZA rendszerben (vendegem.hu) rögzítsük. Ezeket az adatokat a törvényben meghatározott ideig és módon kezeljük (jogi kötelezettség).'],
        ['Hírlevél és visszatérő vendégek', 'Korábbi vendégeinknek alkalmanként ünnepi üdvözletet vagy szezonális ajánlatot küldhetünk. Ilyen levelekről bármikor leiratkozhat egy válaszlevéllel vagy az e-mail címünkre írva; ezt követően nem küldünk több ilyen levelet.'],
        ['Adatfeldolgozók és külső szolgáltatások', 'A honlap és a szolgáltatás működéséhez az alábbi partnereket vesszük igénybe, akik az adatokat a megbízásunkból kezelik: GitHub, Inc. (tárhely); Formspree, Inc. (a kapcsolati űrlap továbbítása); tawk.to inc. (élő chat); Appartman.hu (online foglalási felület); Google LLC (e-mail és betűtípusok betöltése); Booking.com, Airbnb és Szállás.hu (ha ezeken keresztül foglal, az ő adatkezelési tájékoztatójuk is irányadó). Egyes partnerek az Európai Unión kívül (USA) is tárolhatnak adatot, az Európai Bizottság által elfogadott garanciák mellett.'],
        ['Sütik', 'A honlap saját maga nem használ követő vagy hirdetési sütiket. A választott nyelvet a böngészőben tároljuk, hogy legközelebb is azon jelenjen meg az oldal. A beágyazott chat és foglalási felület működéséhez a szolgáltatójuk sütiket helyezhet el.'],
        ['Az Ön jogai', 'Kérheti az Önről kezelt adatokhoz való hozzáférést, azok helyesbítését, törlését vagy kezelésük korlátozását, tiltakozhat az adatkezelés ellen, és kérheti az adatok hordozhatóságát. Kérését az e-mail címünkre küldje; 30 napon belül válaszolunk.'],
        ['Jogorvoslat', 'Panaszával a Nemzeti Adatvédelmi és Információszabadság Hatósághoz fordulhat (NAIH, 1055 Budapest, Falk Miksa utca 9–11., www.naih.hu, ugyfelszolgalat@naih.hu), illetve bírósághoz is fordulhat.'],
      ],
    },
  },
  en: {
    footerImpresszum: 'Legal notice',
    footerPrivacy: 'Privacy policy',
    impresszum: {
      title: 'Legal notice (Impresszum)',
      rows: [
        ['Operator', COMPANY.name],
        ['Registered office', COMPANY.seat],
        ['Company reg. no.', `${COMPANY.regNo} (Court of Registration of the Budapest-Capital Regional Court)`],
        ['Tax number', COMPANY.taxNo],
        ['E-mail', COMPANY.email],
        ['Phone', COMPANY.phone],
        ['Accommodation', COMPANY.sites],
        ['NTAK registration no.', 'Miro House: EG19023010 · Dali House: EG19023027'],
        ['Hosting provider', HOSTING],
      ],
    },
    privacy: {
      title: 'Privacy policy',
      updated: 'Effective: 21 December 2026. The Hungarian version prevails.',
      sections: [
        ['Data controller', `${COMPANY.name} (registered office: ${COMPANY.seat}; company reg. no.: ${COMPANY.regNo}; tax no.: ${COMPANY.taxNo}; e-mail: ${COMPANY.email}; phone: ${COMPANY.phone}).`],
        ['Enquiries', 'If you contact us via the contact form, e-mail, phone or chat, we process your name, e-mail address, phone number and message to answer your question and send an offer (legal basis: steps taken at your request prior to a contract, GDPR Art. 6(1)(b)). If no booking follows, we keep this data for 1 year after the enquiry is closed.'],
        ['Bookings and accommodation', 'For bookings we process the guest’s name, contact details, dates of stay, number of guests and payment details to perform the contract (GDPR Art. 6(1)(b)). Invoicing data is kept for 8 years as required by Hungarian accounting law (legal obligation, GDPR Art. 6(1)(c)).'],
        ['Guest registration and tourist tax', 'Hungarian law (Act CLVI of 2016) requires us to record guests’ identification data in the VIZA system (vendegem.hu) on arrival. We process this data for the period and in the manner set out by law (legal obligation).'],
        ['Newsletter and returning guests', 'We may occasionally send former guests seasonal greetings or offers. You can unsubscribe at any time by replying or writing to our e-mail address, after which we will not send such messages again.'],
        ['Processors and third-party services', 'We use these partners to run the website and our service: GitHub, Inc. (hosting); Formspree, Inc. (contact form delivery); tawk.to inc. (live chat); Appartman.hu (online booking widget); Google LLC (e-mail and web fonts); Booking.com, Airbnb and Szallas.hu (if you book through them, their privacy policies also apply). Some partners may store data outside the EU (USA) under safeguards approved by the European Commission.'],
        ['Cookies', 'The website itself uses no tracking or advertising cookies. Your chosen language is stored in your browser so the site opens in it next time. The embedded chat and booking widget may set cookies of their own providers.'],
        ['Your rights', 'You may request access to, correction, erasure or restriction of your data, object to processing and request data portability. Send your request to our e-mail address; we reply within 30 days.'],
        ['Complaints', 'You may lodge a complaint with the Hungarian National Authority for Data Protection and Freedom of Information (NAIH, 1055 Budapest, Falk Miksa utca 9–11, www.naih.hu, ugyfelszolgalat@naih.hu) or go to court.'],
      ],
    },
  },
};

const pick = (lang) => LEGAL[lang] || LEGAL.en;
export const legalText = (lang) => pick(lang === 'hu' ? 'hu' : 'en');

const box = { background: '#fff', borderRadius: 20, padding: '28px 32px', boxShadow: '0 4px 20px rgba(0,0,0,.04)' };

export const LegalSection = ({ lang, which }) => {
  const L = legalText(lang);
  if (which === 'impresszum') {
    return (
      <div className="section-pad" style={{ maxWidth: 800, margin: '0 auto', padding: '0 24px 60px' }}>
        <h2 style={{ fontFamily: 'var(--heading)', fontSize: 34, color: '#1a2a3a', textAlign: 'center', marginBottom: 28 }}>{L.impresszum.title}</h2>
        <div style={box}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--body)', fontSize: 15, color: '#444' }}>
            <tbody>
              {L.impresszum.rows.map(([k, v]) => (
                <tr key={k} style={{ borderBottom: '1px solid #eef1f4' }}>
                  <th style={{ textAlign: 'left', padding: '10px 16px 10px 0', color: '#1a2a3a', fontWeight: 700, verticalAlign: 'top', whiteSpace: 'nowrap' }}>{k}</th>
                  <td style={{ padding: '10px 0', lineHeight: 1.5 }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
  return (
    <div className="section-pad" style={{ maxWidth: 800, margin: '0 auto', padding: '0 24px 60px' }}>
      <h2 style={{ fontFamily: 'var(--heading)', fontSize: 34, color: '#1a2a3a', textAlign: 'center', marginBottom: 8 }}>{L.privacy.title}</h2>
      <p style={{ textAlign: 'center', fontFamily: 'var(--body)', fontSize: 13, color: '#888', marginBottom: 28 }}>{L.privacy.updated}</p>
      <div style={{ ...box, fontFamily: 'var(--body)', fontSize: 15, color: '#444', lineHeight: 1.7 }}>
        {L.privacy.sections.map(([h, p]) => (
          <div key={h} style={{ marginBottom: 18 }}>
            <h3 style={{ fontFamily: 'var(--heading)', fontSize: 18, color: '#1a2a3a', marginBottom: 4 }}>{h}</h3>
            <p>{p}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
