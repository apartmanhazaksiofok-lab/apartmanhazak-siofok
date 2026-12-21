import { useState } from 'react';

/* ─── Berendezéslista (minden apartmanban) ─── */
export const EQUIPMENT = {
  hu: {
    title: 'Apartman berendezés listája',
    note: 'Minden apartmanban megtalálható. A darabszámok a létszámhoz igazodnak.',
    groups: [
      { icon: '🍳', name: 'Konyhai eszközök és felszerelés', items: ['Elektromos főzőlap', 'Mikrohullámú sütő', 'Hűtőszekrény kis fagyasztó résszel', 'Vízforraló kanna', 'Kotyogós kávéfőző', 'Lábos (3 db)', 'Serpenyő', 'Tálaló tál, tálca', 'Szűrő', 'Merőkanál, tálaló kiszedők', 'Étkészlet kistányérral', 'Savanyús tál', 'Evőeszközök', 'Vizes pohár, söröspohár', 'Bögre, kávés csésze', 'Éles kés, vágódeszka, hámozó', 'Bor- és sörnyitó', 'Üdvözlő kávé, cukor, só'] },
      { icon: '🛏️', name: 'Textíliák', items: ['Ágynemű, ágyneműhuzat, párna', 'Törölköző', 'Kéztörlő', 'Fürdőszoba szőnyeg (1 db)', 'Konyharuha'] },
      { icon: '🧽', name: 'Takarító eszközök', items: ['Hajszárító', 'Vasaló (kérésre)', 'Szemeteszsák', 'Mosogatószivacs, mosogatószer', 'Tisztítószer készlet', 'Felmosó és seprű készlet', 'Ruhaszárító'] },
      { icon: '📺', name: 'Szórakozás', items: ['Okos TV (saját streaming fiók csatlakoztatható)', 'Ingyenes WiFi', 'Társasjátékok', 'Gyerekjátékok'] },
    ],
  },
  en: {
    title: 'Apartment equipment list',
    note: 'Available in every apartment. Quantities match the number of guests.',
    groups: [
      { icon: '🍳', name: 'Kitchen', items: ['Electric hob', 'Microwave', 'Fridge with small freezer', 'Electric kettle', 'Moka pot coffee maker', 'Saucepans (3)', 'Frying pan', 'Serving dish, tray', 'Colander', 'Ladle, serving spoons', 'Dinner set with side plates', 'Small bowls', 'Cutlery', 'Water and beer glasses', 'Mugs, coffee cups', 'Sharp knife, chopping board, peeler', 'Bottle and wine opener', 'Welcome coffee, sugar, salt'] },
      { icon: '🛏️', name: 'Linen', items: ['Bedding, duvet covers, pillows', 'Bath towels', 'Hand towels', 'Bath mat (1)', 'Tea towel'] },
      { icon: '🧽', name: 'Cleaning', items: ['Hairdryer', 'Iron (on request)', 'Bin bags', 'Sponge, washing-up liquid', 'Cleaning products', 'Mop and broom set', 'Clothes drying rack'] },
      { icon: '📺', name: 'Entertainment', items: ['Smart TV (connect your own streaming account)', 'Free WiFi', 'Board games', "Children's toys"] },
    ],
  },
  de: {
    title: 'Ausstattungsliste',
    note: 'In jedem Apartment vorhanden. Die Anzahl richtet sich nach der Gästezahl.',
    groups: [
      { icon: '🍳', name: 'Küche', items: ['Elektrisches Kochfeld', 'Mikrowelle', 'Kühlschrank mit kleinem Gefrierfach', 'Wasserkocher', 'Espressokocher (Mokka)', 'Töpfe (3)', 'Pfanne', 'Servierschüssel, Tablett', 'Sieb', 'Schöpfkelle, Vorlegebesteck', 'Geschirr mit kleinen Tellern', 'Kleine Schüsseln', 'Besteck', 'Wasser- und Biergläser', 'Becher, Kaffeetassen', 'Scharfes Messer, Schneidebrett, Schäler', 'Flaschen- und Weinöffner', 'Begrüßungskaffee, Zucker, Salz'] },
      { icon: '🛏️', name: 'Textilien', items: ['Bettwäsche, Bezüge, Kissen', 'Handtücher', 'Gästehandtücher', 'Badematte (1)', 'Geschirrtuch'] },
      { icon: '🧽', name: 'Reinigung', items: ['Föhn', 'Bügeleisen (auf Anfrage)', 'Müllbeutel', 'Schwamm, Spülmittel', 'Reinigungsmittel', 'Wisch- und Besenset', 'Wäscheständer'] },
      { icon: '📺', name: 'Unterhaltung', items: ['Smart-TV (eigenes Streaming-Konto möglich)', 'Kostenloses WLAN', 'Gesellschaftsspiele', 'Kinderspielzeug'] },
    ],
  },
  pl: {
    title: 'Wyposażenie apartamentu',
    note: 'Dostępne w każdym apartamencie. Ilości dostosowane do liczby gości.',
    groups: [
      { icon: '🍳', name: 'Kuchnia', items: ['Płyta elektryczna', 'Mikrofalówka', 'Lodówka z małym zamrażalnikiem', 'Czajnik elektryczny', 'Kawiarka', 'Garnki (3)', 'Patelnia', 'Półmisek, taca', 'Durszlak', 'Chochla, łyżki do serwowania', 'Zastawa z talerzykami', 'Miseczki', 'Sztućce', 'Szklanki do wody i piwa', 'Kubki, filiżanki', 'Ostry nóż, deska, obieraczka', 'Otwieracz do butelek i wina', 'Kawa powitalna, cukier, sól'] },
      { icon: '🛏️', name: 'Tekstylia', items: ['Pościel, poszwy, poduszki', 'Ręczniki', 'Ręczniki do rąk', 'Dywanik łazienkowy (1)', 'Ścierka kuchenna'] },
      { icon: '🧽', name: 'Sprzątanie', items: ['Suszarka do włosów', 'Żelazko (na życzenie)', 'Worki na śmieci', 'Gąbka, płyn do naczyń', 'Środki czystości', 'Mop i zmiotka', 'Suszarka na pranie'] },
      { icon: '📺', name: 'Rozrywka', items: ['Smart TV (możliwość podłączenia własnego konta streamingowego)', 'Bezpłatne WiFi', 'Gry planszowe', 'Zabawki dla dzieci'] },
    ],
  },
  sk: {
    title: 'Vybavenie apartmánu',
    note: 'K dispozícii v každom apartmáne. Počty zodpovedajú počtu hostí.',
    groups: [
      { icon: '🍳', name: 'Kuchyňa', items: ['Elektrická varná doska', 'Mikrovlnná rúra', 'Chladnička s malým mrazničkou', 'Rýchlovarná kanvica', 'Moka kávovar', 'Hrnce (3)', 'Panvica', 'Servírovacia misa, podnos', 'Sitko', 'Naberačka, servírovacie lyžice', 'Jedálenská súprava s tanierikmi', 'Misky', 'Príbory', 'Poháre na vodu a pivo', 'Hrnčeky, šálky na kávu', 'Ostrý nôž, doska, škrabka', 'Otvárač na fľaše a víno', 'Uvítacia káva, cukor, soľ'] },
      { icon: '🛏️', name: 'Textílie', items: ['Posteľná bielizeň, obliečky, vankúše', 'Uteráky', 'Uteráky na ruky', 'Kúpeľňová predložka (1)', 'Utierka'] },
      { icon: '🧽', name: 'Upratovanie', items: ['Fén', 'Žehlička (na požiadanie)', 'Vrecia na odpad', 'Špongia, prostriedok na riad', 'Čistiace prostriedky', 'Mop a metla', 'Sušiak na prádlo'] },
      { icon: '📺', name: 'Zábava', items: ['Smart TV (možno pripojiť vlastný streamingový účet)', 'Bezplatné WiFi', 'Spoločenské hry', 'Detské hračky'] },
    ],
  },
};

export const EquipmentModal = ({ lang, onClose }) => {
  const e = EQUIPMENT[lang] || EQUIPMENT.hu;
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(10,20,30,.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div role="dialog" aria-modal="true" onClick={(ev) => ev.stopPropagation()} style={{ background: '#fff', borderRadius: 20, maxWidth: 760, width: '100%', maxHeight: '88vh', overflowY: 'auto', padding: '28px 28px 24px', position: 'relative' }}>
        <button onClick={onClose} aria-label="Bezárás" style={{ position: 'absolute', top: 14, right: 14, width: 36, height: 36, borderRadius: '50%', border: 'none', background: '#f0f3f6', cursor: 'pointer', fontSize: 18 }}>✕</button>
        <h3 style={{ fontFamily: 'var(--heading)', fontSize: 26, color: '#1a2a3a', marginBottom: 6 }}>{e.title}</h3>
        <p style={{ fontFamily: 'var(--body)', fontSize: 14, color: '#777', marginBottom: 20 }}>{e.note}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18 }}>
          {e.groups.map((g) => (
            <div key={g.name} style={{ background: '#f8f9fb', borderRadius: 14, padding: '16px 18px' }}>
              <h4 style={{ fontFamily: 'var(--heading)', fontSize: 17, color: '#1a5276', marginBottom: 10 }}>{g.icon} {g.name}</h4>
              <ul style={{ listStyle: 'none', fontFamily: 'var(--body)', fontSize: 14, color: '#444', lineHeight: 1.75 }}>
                {g.items.map((it) => <li key={it}>✓ {it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ─── GY.I.K. ─── */
export const FAQ_TEXT = {
  hu: { title: 'Gyakran Ismételt Kérdések', desc: 'Minden, amit érdemes tudni foglalás előtt', more: 'Nem találta a választ? Írjon vagy hívjon minket!', equipment: 'Berendezés lista megtekintése →' },
  en: { title: 'Frequently Asked Questions', desc: 'Everything worth knowing before you book', more: "Didn't find your answer? Write to us or give us a call!", equipment: 'View equipment list →' },
  de: { title: 'Häufig gestellte Fragen', desc: 'Alles Wissenswerte vor der Buchung', more: 'Keine Antwort gefunden? Schreiben oder rufen Sie uns an!', equipment: 'Ausstattungsliste ansehen →' },
  pl: { title: 'Najczęściej zadawane pytania', desc: 'Wszystko, co warto wiedzieć przed rezerwacją', more: 'Nie znalazłeś odpowiedzi? Napisz lub zadzwoń do nas!', equipment: 'Zobacz listę wyposażenia →' },
  sk: { title: 'Často kladené otázky', desc: 'Všetko, čo je dobré vedieť pred rezerváciou', more: 'Nenašli ste odpoveď? Napíšte alebo zavolajte nám!', equipment: 'Zobraziť zoznam vybavenia →' },
};

// b = a T[lang].booking szövegei, így a feltételek egy helyen változnak
export const faqItems = (lang, b) => ({
  hu: [
    { q: 'Van recepció?', a: 'Nincs. Önálló apartmanházak vagyunk, 0–24 órás recepció nincs, és mi sem lakunk a házban. Érkezéskor és távozáskor személyesen találkozunk, közben telefonon (+36 70 540 1107) érhető el minket.' },
    { q: 'Milyen nyelven tudunk beszélni?', a: 'Magyarul, angolul és németül is szívesen beszélünk Önnel telefonon.' },
    { q: 'Hogyan tudok foglalni?', a: 'A Foglalás oldalon online, telefonon (+36 70 540 1107) vagy e-mailben (apartmanhazaksiofok@gmail.com). Booking.com-on, Airbnb-n és Szállás.hu-n is megtalál minket. Közvetlen foglalásnál a foglalás az 50% előleg beérkezésével válik véglegessé.' },
    { q: 'Mik a lemondási feltételek?', a: `${b.cancelDesc}. A határidők az érkezés napjától számítanak.` },
    { q: 'Hogyan lehet fizetni?', a: 'Átutalással vagy készpénzzel, forintban vagy euróban. Euróban történő átutalásnál az átfutási idő miatt a teljes összeget legkésőbb 5 nappal érkezés előtt kell kifizetni. Bankkártya-terminálunk nincs. Euróban történő készpénzes fizetésnél a visszajárót forintban tudjuk adni.' },
    { q: 'Elfogadnak SZÉP kártyát?', a: 'Igen, OTP SZÉP kártyát fogadunk el. A fizetés interneten keresztül történik (terminál nincs), és a teljes összeget legkésőbb 3 nappal érkezés előtt ki kell fizetni.' },
    { q: 'Mennyi az idegenforgalmi adó (IFA)?', a: `750 Ft vagy 2,5 EUR személyenként és éjszakánként, csak 18 év felett. A vendég fizeti érkezéskor vagy előtte, készpénzben vagy átutalással; SZÉP kártyával nem fizethető. Érkezéskor törvényi előírás szerint a vendegem.hu rendszerben regisztráljuk a vendégeket, ezért kérjük, a 18 év felettiek hozzák magukkal személyi igazolványukat és lakcímkártyájukat.` },
    { q: 'Mikor lehet érkezni és távozni?', a: 'Érkezés 15:00–18:00, távozás 10:00–11:00 között. Mivel nem a helyszínen lakunk, és az apartmant személyesen adjuk át és vesszük vissza, kérjük, az érkezés előtt, de legkésőbb az érkezés napján délelőtt jelezze, nagyjából mikor érkezik, és érkezés előtt fél órával jelentkezzen telefonon vagy e-mailben. A távozás időpontját is kérjük előre egyeztetni. Korábbi érkezést kérjük, egyeztessen velünk.' },
    { q: 'Hány éjszakára lehet foglalni?', a: `${b.preseason}: ${b.preseasonDesc} ${b.highseason}: ${b.highseasonDesc} ${b.postseason}: ${b.postseasonDesc}` },
    { q: 'Hol lehet parkolni?', a: 'Miro Ház: apartmanonként egy autó parkolhat a kertben. További autók a ház előtti ingyenes parkolókban állhatnak meg, ha van szabad hely.\nDali Ház: érkezési sorrendben lehet parkolni: egy nagy autó a kerítés mellett az utcán, két közepes autó a kertben, egy kis autó a kertben. Ha egy apartman több autóval érkezik, a környező utcákban lehet megállni (ingyenes, kivéve ahol tábla tiltja).\nA Piros Stúdió vendégei az utcán, illetve a környező utcákban parkolhatnak, ingyenesen.' },
    { q: 'Hozhatok kisállatot?', a: 'Igen, közepes termetű kutyát vagy macskát (max. 15 kg), apartmanonként egyet, előzetes bejelentéssel. Felár: 1 500 Ft/nap. A kertben a kutyát pórázon kell tartani, a dolgát a kerten kívül végezze el. A közeli strandra ott lehet vinni, ahol tábla engedélyezi.' },
    { q: 'Mi van az apartmanban?', a: 'Felszerelt konyha (elektromos főzőlap, mikró, hűtő, vízforraló, kotyogós kávéfőző, edények, étkészlet), ágynemű, törölköző, tisztítószerek, okos TV és ingyenes WiFi.', equipment: true },
    { q: 'Milyen ágyak vannak?', a: 'Heverő típusú ágyak, félkemény matraccal. Ahol az apartmannál pótágy szerepel, ott a nappaliban kihúzható ágy van.' },
    { q: 'Van mosógép?', a: 'Mosógép a Zöld és a Sárga apartmanban van. Ha legalább két hetet tölt nálunk, felárért mosást is vállalunk.' },
    { q: 'Van TV és internet?', a: 'Igen, minden apartmanban okos TV van, amelyre saját streaming fiók (pl. Netflix) is csatlakoztatható, és ingyenes WiFi.' },
    { q: 'Van ágynemű és törölköző?', a: 'Igen, a létszámnak megfelelően ágyneműt, párnát, törölközőt és kéztörlőt biztosítunk. Egy hétnél hosszabb tartózkodásnál kérésre hetente cseréljük.' },
    { q: 'Van légkondicionáló?', a: 'Igen, minden apartmanban van hűtő-fűtő légkondicionáló és WiFi.' },
    { q: 'Van babaágy és etetőszék?', a: 'Igen, korlátozott számban van babaágy, etetőszék, fellépő, WC-szűkítő, valamint pléd és lepedő hozzá. Ingyenesek, de kérjük, foglaláskor jelezze, hogy biztosan legyen.' },
    { q: 'Kell fizetni a gyerekek után?', a: 'Nem. Az apartmanoknak fix ára van, nem személyenként számolunk. Plusz díjat csak a pótágyon alvó személy után (kivéve a babaágyat) és a háziállat után kérünk. Az idegenforgalmi adót is csak a 18 év felettiek fizetik.' },
    { q: 'Milyen messze van a strand?', a: 'A Miro Ház 150 m-re, a Dali Ház 200 m-re van az ingyenes Aranyparti szabadstrandtól. Bolt 100 m-re, buszmegálló 50 m-re található.' },
    { q: 'Csendes a környék?', a: 'Igen. A házak Siófok csendes, zöldövezeti részén, az Aranyparton vannak, távol a bulinegyed (Petőfi sétány) nyüzsgésétől. A házirend szerint este 22:00 után csendet kérünk.' },
    { q: 'Hogyan lehet eljutni hozzánk autó nélkül?', a: 'Vonattal: Budapestről közvetlen vonatok járnak. A legközelebbi vasútállomás Siófok-Szabadifürdő, innen kb. 15 perc gyalog. A Siófok központi pályaudvartól kb. 15 perc tömegközlekedéssel. A helyi busz megállója pár tíz méterre van a házaktól. Siófokon rollert is lehet bérelni.' },
    { q: 'Hol lehet vásárolni, enni?', a: 'Kis élelmiszerbolt 100 m-re van. Az Aranyparti strandon büfék és éttermek várják, nagyobb áruházak pár perc autóval érhetők el. Online is rendelhet bevásárlást házhoz szállítással: a Tesco online és a Kifli.hu is szállít Siófokra.' },
    { q: 'Melyik apartman van a földszinten?', a: 'Földszinti: Sárga, Barna (Miro Ház), Piros Stúdió és Zöld (Dali Ház). Emeleti: Szürke, Kék (Miro Ház), Bézs és Lila (Dali Ház). Ha lépcsőzés nehézséget okoz, válasszon földszinti apartmant.' },
    { q: 'Szabad dohányozni?', a: 'Az apartmanokban tilos. Dohányozni csak a teraszon lehet, csukott ajtó mellett, hamutálat használva.' },
    { q: 'Van grill és játszótér?', a: 'Igen, mindkét házban van közös kerti grill, a Miro Házban játszótér, mindkettőben homokozó. Kérjük, használat után a grillt tisztán hagyják, a játszóteret rendeltetésszerűen használják, és a játékokat pakolják el.' },
    { q: 'Van hajszárító és vasaló?', a: 'Hajszárító minden apartmanban van, vasalót kérésre biztosítunk.' },
    { q: 'Van strandtörölköző, napernyő?', a: 'Strandtörölközőt és napernyőt nem tudunk biztosítani, ezeket kérjük, hozza magával.' },
    { q: 'Kell kauciót vagy takarítási díjat fizetni?', a: 'Nem. Kauciót nem kérünk, és külön takarítási díj sincs.' },
    { q: 'Kérhetek céges számlát?', a: 'Igen, céges számla kérhető, csak kérjük, előre jelezze.' },
    { q: 'Hol tudom tárolni a kerékpárt? Lehet elektromos autót tölteni?', a: 'Kerékpárnak van hely. Elektromos autó töltésére sajnos semmilyen módon nincs lehetőség.' },
    { q: 'Lehet bulit, legénybúcsút tartani?', a: 'Nem. Legénybúcsúra, lánybúcsúra és házibulira nincs lehetőség, házaink a családok és a pihenni vágyók nyugalmát szolgálják.' },
    { q: 'Van kávé, cukor, só az apartmanban?', a: 'Igen, érkezéskor üdvözlő kávéval, cukorral és sóval várjuk.' },
  ],
  en: [
    { q: 'Is there a reception?', a: 'No. We are independent apartment houses with no 24-hour reception, and we do not live in the house. We meet you in person on arrival and departure, and you can reach us by phone (+36 70 540 1107) during your stay.' },
    { q: 'Which languages do you speak?', a: 'We are happy to talk to you in Hungarian, English or German on the phone.' },
    { q: 'How can I book?', a: 'Online on our Booking page, by phone (+36 70 540 1107) or by e-mail (apartmanhazaksiofok@gmail.com). You can also find us on Booking.com, Airbnb and Szallas.hu. For direct bookings the reservation is confirmed once the 50% deposit arrives.' },
    { q: 'What is the cancellation policy?', a: `${b.cancelDesc}. Deadlines are counted from the day of arrival.` },
    { q: 'How can I pay?', a: 'By bank transfer or in cash, in HUF or EUR. For transfers in euros, the full amount must be paid at least 5 days before arrival because of the transfer time. We have no card terminal. If you pay cash in euros, we can only give change in forints.' },
    { q: 'Do you accept SZÉP card?', a: 'Yes, we accept OTP SZÉP card. Payment is made online (no terminal) and the full amount must be paid at least 3 days before arrival.' },
    { q: 'How much is the tourist tax?', a: `750 HUF or 2.5 EUR per person per night, only for guests over 18. Paid by the guest on or before arrival, in cash or by bank transfer; it cannot be paid by SZÉP card. By law we register guests on vendegem.hu at check-in, so guests over 18 please bring an ID card and proof of address.` },
    { q: 'When are check-in and check-out?', a: 'Check-in 15:00–18:00, check-out 10:00–11:00. We do not live on site and hand over and take back the apartment in person, so please let us know your approximate arrival time in advance, at the latest on the morning of your arrival day, and contact us by phone or e-mail half an hour before you arrive. Please also agree your departure time with us in advance. Earlier arrival only by arrangement.' },
    { q: 'What is the minimum stay?', a: `${b.preseason}: ${b.preseasonDesc} ${b.highseason}: ${b.highseasonDesc} ${b.postseason}: ${b.postseasonDesc}` },
    { q: 'Where can I park?', a: 'Miro House: one car per apartment in the garden. Further cars can use the free parking spaces in front of the house, if available.\nDali House: first come, first served: one large car by the fence on the street, two medium cars and one small car in the garden. Apartments arriving with more cars can park in the surrounding streets (free, except where signs prohibit).\nRed Studio (Piros) guests can park for free on the street and in the surrounding streets.' },
    { q: 'Can I bring a pet?', a: 'Yes, one medium-sized dog or cat (max. 15 kg) per apartment, announced in advance. Surcharge: 1,500 HUF/day. Dogs must be kept on a leash in the garden and do their business outside the garden. They may go to the nearby beach where signs allow.' },
    { q: 'What is in the apartment?', a: 'Equipped kitchen (electric hob, microwave, fridge, kettle, moka pot, cookware, dinner set), bedding, towels, cleaning supplies, smart TV and free WiFi.', equipment: true },
    { q: 'What kind of beds are there?', a: 'Divan-type beds with medium-firm mattresses. Where an apartment lists an extra bed, it is a pull-out bed in the living room.' },
    { q: 'Is there a washing machine?', a: 'The Green and Yellow apartments have a washing machine. For stays of at least two weeks we can do laundry for an extra charge.' },
    { q: 'Is there TV and internet?', a: 'Yes, every apartment has a smart TV where you can log in to your own streaming account (e.g. Netflix), and free WiFi.' },
    { q: 'Are bed linen and towels provided?', a: 'Yes, bedding, pillows, towels and hand towels are provided for every guest. For stays longer than a week we change them weekly on request.' },
    { q: 'Is there air conditioning?', a: 'Yes, every apartment has air conditioning (cooling and heating) and WiFi.' },
    { q: 'Do you have a baby cot and high chair?', a: 'Yes, in limited numbers: baby cot, high chair, step stool, toilet seat reducer, plus blanket and sheet. They are free of charge, but please request them when booking.' },
    { q: 'Do I pay extra for children?', a: 'No. Each apartment has a fixed price, not a per-person rate. Extra charges apply only for a person sleeping on an extra bed (a baby cot is free) and for pets. Tourist tax is also paid only by guests over 18.' },
    { q: 'How far is the beach?', a: 'Miro House is 150 m and Dali House 200 m from the free Golden Shore (Aranypart) beach. A shop is 100 m and a bus stop 50 m away.' },
    { q: 'Is the area quiet?', a: 'Yes. The houses are in the quiet, green part of Siófok on the Golden Shore (Aranypart), away from the busy party district (Petőfi promenade). Quiet hours start at 22:00.' },
    { q: 'How can I get there without a car?', a: 'By train: direct trains run from Budapest. The nearest station is Siófok-Szabadifürdő, about a 15-minute walk away. From Siófok main station it takes about 15 minutes by public transport. The local bus stop is a few dozen metres from the houses. Scooters can also be rented in Siófok.' },
    { q: 'Where can I shop and eat?', a: 'A small grocery store is 100 m away. Snack bars and restaurants are on the Golden Shore beach, and larger supermarkets are a few minutes by car. You can also order groceries online with home delivery: Tesco online and Kifli.hu both deliver to Siófok.' },
    { q: 'Which apartments are on the ground floor?', a: 'Ground floor: Yellow, Brown (Miro House), Red Studio and Green (Dali House). Upstairs: Grey, Blue (Miro House), Beige and Purple (Dali House). If stairs are difficult, please choose a ground-floor apartment.' },
    { q: 'Is smoking allowed?', a: 'Not inside the apartments. Smoking is allowed on the terrace only, with the door closed and using an ashtray.' },
    { q: 'Is there a barbecue and playground?', a: 'Yes, both houses have a shared garden barbecue, Miro House has a playground and both have a sandpit. Please leave the barbecue clean after use, use the playground as intended and put the toys away.' },
    { q: 'Is there a hairdryer and iron?', a: 'Every apartment has a hairdryer; an iron is available on request.' },
    { q: 'Are beach towels and umbrellas provided?', a: 'We cannot provide beach towels or sun umbrellas, so please bring your own.' },
    { q: 'Is there a deposit or cleaning fee?', a: 'No. We do not ask for a security deposit and there is no separate cleaning fee.' },
    { q: 'Can I get a company invoice?', a: 'Yes, a company invoice is available; please tell us in advance.' },
    { q: 'Where can I keep bicycles? Can I charge an electric car?', a: 'There is space for bicycles. Unfortunately there is no way to charge an electric car.' },
    { q: 'Can we hold a party or stag/hen party?', a: 'No. Stag and hen parties and house parties are not allowed; our houses are for families and guests looking for peace and quiet.' },
    { q: 'Is there coffee, sugar and salt?', a: 'Yes, we welcome you with complimentary coffee, sugar and salt.' },
  ],
  de: [
    { q: 'Gibt es eine Rezeption?', a: 'Nein. Wir sind eigenständige Apartmenthäuser ohne 24-Stunden-Rezeption und wohnen nicht im Haus. Bei An- und Abreise treffen wir Sie persönlich, während des Aufenthalts sind wir telefonisch erreichbar (+36 70 540 1107).' },
    { q: 'Welche Sprachen sprechen Sie?', a: 'Am Telefon sprechen wir gerne Ungarisch, Englisch oder Deutsch mit Ihnen.' },
    { q: 'Wie kann ich buchen?', a: 'Online auf unserer Buchungsseite, telefonisch (+36 70 540 1107) oder per E-Mail (apartmanhazaksiofok@gmail.com). Sie finden uns auch auf Booking.com, Airbnb und Szallas.hu. Bei Direktbuchung ist die Reservierung mit Eingang der Anzahlung von 50 % bestätigt.' },
    { q: 'Wie sind die Stornobedingungen?', a: `${b.cancelDesc}. Die Fristen zählen ab dem Anreisetag.` },
    { q: 'Wie kann ich bezahlen?', a: 'Per Überweisung oder bar, in HUF oder EUR. Bei Überweisung in Euro muss wegen der Laufzeit der volle Betrag spätestens 5 Tage vor Anreise bezahlt sein. Ein Kartenterminal haben wir nicht. Bei Barzahlung in Euro können wir das Wechselgeld nur in Forint geben.' },
    { q: 'Akzeptieren Sie die SZÉP-Karte?', a: 'Ja, die OTP SZÉP-Karte. Die Zahlung erfolgt online (kein Terminal), der volle Betrag muss spätestens 3 Tage vor Anreise bezahlt sein.' },
    { q: 'Wie hoch ist die Kurtaxe?', a: `750 HUF oder 2,5 EUR pro Person und Nacht, nur ab 18 Jahren. Zahlbar bei oder vor Anreise, bar oder per Überweisung; nicht mit SZÉP-Karte. Gesetzlich registrieren wir die Gäste bei Ankunft auf vendegem.hu – Gäste über 18 bitte Ausweis und Adressnachweis mitbringen.` },
    { q: 'Wann sind An- und Abreise?', a: 'Anreise 15:00–18:00, Abreise 10:00–11:00. Da wir nicht vor Ort wohnen und das Apartment persönlich übergeben und abnehmen, teilen Sie uns bitte vorab, spätestens am Vormittag des Anreisetages, Ihre ungefähre Ankunftszeit mit und melden Sie sich eine halbe Stunde vor Ankunft telefonisch oder per E-Mail. Auch die Abreisezeit bitte vorab absprechen. Frühere Anreise nur nach Absprache.' },
    { q: 'Wie lange ist der Mindestaufenthalt?', a: `${b.preseason}: ${b.preseasonDesc} ${b.highseason}: ${b.highseasonDesc} ${b.postseason}: ${b.postseasonDesc}` },
    { q: 'Wo kann ich parken?', a: 'Miro Haus: ein Auto pro Apartment im Garten. Weitere Autos auf den kostenlosen Parkplätzen vor dem Haus, falls frei.\nDali Haus: nach Ankunftsreihenfolge – ein großes Auto am Zaun auf der Straße, zwei mittlere und ein kleines Auto im Garten. Weitere Autos können in den umliegenden Straßen parken (kostenlos, außer wo Schilder es verbieten).\nGäste des Roten Studios (Piros) parken kostenlos auf der Straße und in den umliegenden Straßen.' },
    { q: 'Darf ich ein Haustier mitbringen?', a: 'Ja, einen mittelgroßen Hund oder eine Katze (max. 15 kg) pro Apartment, nach vorheriger Anmeldung. Aufpreis: 1.500 HUF/Tag. Im Garten muss der Hund an der Leine bleiben und sein Geschäft außerhalb des Gartens erledigen. An den nahen Strand darf er, wo Schilder es erlauben.' },
    { q: 'Was gibt es im Apartment?', a: 'Ausgestattete Küche (Kochfeld, Mikrowelle, Kühlschrank, Wasserkocher, Espressokocher, Töpfe, Geschirr), Bettwäsche, Handtücher, Reinigungsmittel, Smart-TV und kostenloses WLAN.', equipment: true },
    { q: 'Welche Betten gibt es?', a: 'Liegenartige Betten (Divan) mit mittelfesten Matratzen. Wo beim Apartment ein Zustellbett angegeben ist, ist es ein ausziehbares Bett im Wohnzimmer.' },
    { q: 'Gibt es eine Waschmaschine?', a: 'Das Grüne und das Gelbe Apartment haben eine Waschmaschine. Bei Aufenthalten ab zwei Wochen übernehmen wir gegen Aufpreis die Wäsche.' },
    { q: 'Gibt es TV und Internet?', a: 'Ja, jedes Apartment hat einen Smart-TV, auf dem Sie Ihr eigenes Streaming-Konto (z. B. Netflix) nutzen können, und kostenloses WLAN.' },
    { q: 'Sind Bettwäsche und Handtücher inklusive?', a: 'Ja, für jeden Gast. Bei Aufenthalten über eine Woche wechseln wir auf Wunsch wöchentlich.' },
    { q: 'Gibt es eine Klimaanlage?', a: 'Ja, jedes Apartment hat eine Klimaanlage (Kühlen und Heizen) und WLAN.' },
    { q: 'Gibt es Babybett und Hochstuhl?', a: 'Ja, in begrenzter Zahl: Babybett, Hochstuhl, Tritthocker, WC-Sitzverkleinerer sowie Decke und Laken. Kostenlos, bitte bei der Buchung angeben.' },
    { q: 'Muss ich für Kinder extra zahlen?', a: 'Nein. Jedes Apartment hat einen Festpreis, nicht pro Person. Aufpreis gibt es nur für eine Person auf dem Zustellbett (das Babybett ist kostenlos) und für Haustiere. Auch die Kurtaxe zahlen nur Gäste ab 18 Jahren.' },
    { q: 'Wie weit ist der Strand?', a: 'Das Miro Haus liegt 150 m, das Dali Haus 200 m vom kostenlosen Strand am Goldenen Ufer (Aranypart). Laden 100 m, Bushaltestelle 50 m.' },
    { q: 'Ist die Gegend ruhig?', a: 'Ja. Die Häuser liegen im ruhigen, grünen Teil Siófoks am Goldenen Ufer (Aranypart), weit weg vom Partyviertel (Petőfi-Promenade). Ab 22:00 Uhr gilt Nachtruhe.' },
    { q: 'Wie komme ich ohne Auto hin?', a: 'Mit dem Zug: Direkte Züge fahren ab Budapest. Der nächste Bahnhof ist Siófok-Szabadifürdő, ca. 15 Minuten zu Fuß. Vom Hauptbahnhof Siófok sind es ca. 15 Minuten mit öffentlichen Verkehrsmitteln. Die Haltestelle des Stadtbusses liegt nur wenige Dutzend Meter von den Häusern entfernt. In Siófok kann man auch Roller mieten.' },
    { q: 'Wo kann ich einkaufen und essen?', a: 'Ein kleiner Lebensmittelladen ist 100 m entfernt. Imbisse und Restaurants gibt es am Strand Aranypart, größere Supermärkte sind wenige Autominuten entfernt. Lebensmittel können Sie auch online mit Lieferung bestellen: Tesco online und Kifli.hu liefern nach Siófok.' },
    { q: 'Welche Apartments liegen im Erdgeschoss?', a: 'Erdgeschoss: Gelb, Braun (Miro Haus), Rotes Studio und Grün (Dali Haus). Obergeschoss: Grau, Blau (Miro Haus), Beige und Lila (Dali Haus). Wenn Treppen schwierig sind, wählen Sie bitte ein Erdgeschoss-Apartment.' },
    { q: 'Darf man rauchen?', a: 'In den Apartments nicht. Rauchen nur auf der Terrasse, bei geschlossener Tür und mit Aschenbecher.' },
    { q: 'Gibt es Grill und Spielplatz?', a: 'Ja, beide Häuser haben einen gemeinsamen Gartengrill, das Miro Haus einen Spielplatz, beide einen Sandkasten. Bitte den Grill nach Gebrauch sauber hinterlassen, den Spielplatz bestimmungsgemäß nutzen und die Spielsachen wegräumen.' },
    { q: 'Gibt es Föhn und Bügeleisen?', a: 'Jedes Apartment hat einen Föhn, ein Bügeleisen gibt es auf Anfrage.' },
    { q: 'Gibt es Strandtücher und Sonnenschirme?', a: 'Strandtücher und Sonnenschirme können wir nicht anbieten, bitte bringen Sie diese mit.' },
    { q: 'Gibt es eine Kaution oder Reinigungsgebühr?', a: 'Nein. Wir verlangen keine Kaution und es gibt keine separate Reinigungsgebühr.' },
    { q: 'Kann ich eine Firmenrechnung bekommen?', a: 'Ja, eine Firmenrechnung ist möglich, bitte teilen Sie es uns vorab mit.' },
    { q: 'Wo kann ich Fahrräder abstellen? Kann ich ein E-Auto laden?', a: 'Für Fahrräder ist Platz vorhanden. Ein E-Auto kann leider auf keine Weise geladen werden.' },
    { q: 'Sind Partys oder Junggesellenabschiede erlaubt?', a: 'Nein. Junggesellenabschiede und Partys sind nicht möglich; unsere Häuser sind für Familien und Erholungssuchende.' },
    { q: 'Gibt es Kaffee, Zucker und Salz?', a: 'Ja, zur Begrüßung stehen Kaffee, Zucker und Salz bereit.' },
  ],
  pl: [
    { q: 'Czy jest recepcja?', a: 'Nie. Jesteśmy samodzielnymi domami apartamentowymi, bez całodobowej recepcji, i nie mieszkamy w domu. Spotykamy się osobiście przy przyjeździe i wyjeździe, a w trakcie pobytu jesteśmy dostępni telefonicznie (+36 70 540 1107).' },
    { q: 'W jakich językach można się porozumieć?', a: 'Telefonicznie chętnie porozmawiamy po węgiersku, angielsku lub niemiecku.' },
    { q: 'Jak mogę zarezerwować?', a: 'Online na stronie Rezerwacja, telefonicznie (+36 70 540 1107) lub e-mailem (apartmanhazaksiofok@gmail.com). Jesteśmy też na Booking.com, Airbnb i Szallas.hu. Przy rezerwacji bezpośredniej rezerwacja jest potwierdzona po wpłacie zaliczki 50%.' },
    { q: 'Jakie są warunki anulowania?', a: `${b.cancelDesc}. Terminy liczone są od dnia przyjazdu.` },
    { q: 'Jak można zapłacić?', a: 'Przelewem lub gotówką, w HUF lub EUR. Przy przelewie w euro, ze względu na czas realizacji, całą kwotę należy zapłacić najpóźniej 5 dni przed przyjazdem. Nie mamy terminala płatniczego. Przy płatności gotówką w euro resztę wydajemy w forintach.' },
    { q: 'Czy akceptujecie kartę SZÉP?', a: 'Tak, kartę OTP SZÉP. Płatność odbywa się online (brak terminala), a całą kwotę należy zapłacić najpóźniej 3 dni przed przyjazdem.' },
    { q: 'Ile wynosi opłata turystyczna?', a: `750 HUF lub 2,5 EUR za osobę za noc, tylko powyżej 18 lat. Płatna przy przyjeździe lub wcześniej, gotówką lub przelewem; nie można jej opłacić kartą SZÉP. Zgodnie z prawem rejestrujemy gości w systemie vendegem.hu przy przyjeździe – osoby powyżej 18 lat prosimy o dowód osobisty i potwierdzenie adresu.` },
    { q: 'W jakich godzinach przyjazd i wyjazd?', a: 'Przyjazd 15:00–18:00, wyjazd 10:00–11:00. Nie mieszkamy na miejscu, a apartament przekazujemy i odbieramy osobiście, dlatego prosimy wcześniej, najpóźniej rano w dniu przyjazdu, podać przybliżoną godzinę przyjazdu i odezwać się telefonicznie lub e-mailem pół godziny przed przyjazdem. Godzinę wyjazdu również prosimy uzgodnić wcześniej. Wcześniejszy przyjazd tylko po uzgodnieniu.' },
    { q: 'Jaki jest minimalny pobyt?', a: `${b.preseason}: ${b.preseasonDesc} ${b.highseason}: ${b.highseasonDesc} ${b.postseason}: ${b.postseasonDesc}` },
    { q: 'Gdzie można parkować?', a: 'Dom Miro: jeden samochód na apartament w ogrodzie. Kolejne auta na bezpłatnych miejscach przed domem, jeśli są wolne.\nDom Dali: według kolejności przyjazdu – jeden duży samochód przy ogrodzeniu na ulicy, dwa średnie i jeden mały w ogrodzie. Przy większej liczbie aut można parkować na okolicznych ulicach (bezpłatnie, poza miejscami ze znakiem zakazu).\nGoście Czerwonego Studia (Piros) parkują bezpłatnie na ulicy i w okolicznych ulicach.' },
    { q: 'Czy mogę przyjechać ze zwierzęciem?', a: 'Tak, z jednym średnim psem lub kotem (maks. 15 kg) na apartament, po wcześniejszym zgłoszeniu. Dopłata: 1500 HUF/dzień. W ogrodzie pies musi być na smyczy, a potrzeby załatwia poza ogrodem. Na pobliską plażę można go zabrać tam, gdzie pozwalają znaki.' },
    { q: 'Co jest w apartamencie?', a: 'Wyposażona kuchnia (płyta elektryczna, mikrofalówka, lodówka, czajnik, kawiarka, garnki, zastawa), pościel, ręczniki, środki czystości, smart TV i bezpłatne WiFi.', equipment: true },
    { q: 'Jakie są łóżka?', a: 'Łóżka typu tapczan z materacem średnio twardym. Tam, gdzie przy apartamencie podano dostawkę, jest to rozkładane łóżko w salonie.' },
    { q: 'Czy jest pralka?', a: 'Pralka jest w apartamencie Zielonym i Żółtym. Przy pobytach od dwóch tygodni możemy wyprać rzeczy za dopłatą.' },
    { q: 'Czy jest TV i internet?', a: 'Tak, w każdym apartamencie jest smart TV, na którym można zalogować się do własnego konta streamingowego (np. Netflix), oraz bezpłatne WiFi.' },
    { q: 'Czy pościel i ręczniki są zapewnione?', a: 'Tak, dla każdego gościa. Przy pobytach dłuższych niż tydzień wymieniamy je co tydzień na życzenie.' },
    { q: 'Czy jest klimatyzacja?', a: 'Tak, w każdym apartamencie jest klimatyzacja (chłodzenie i ogrzewanie) oraz WiFi.' },
    { q: 'Czy jest łóżeczko i krzesełko do karmienia?', a: 'Tak, w ograniczonej liczbie: łóżeczko, krzesełko do karmienia, podest, nakładka na WC oraz kocyk i prześcieradło. Bezpłatnie, prosimy zgłosić przy rezerwacji.' },
    { q: 'Czy płaci się za dzieci?', a: 'Nie. Apartamenty mają stałą cenę, nie liczymy za osobę. Dopłata dotyczy tylko osoby śpiącej na dostawce (łóżeczko dziecięce jest bezpłatne) oraz zwierząt. Opłatę turystyczną płacą wyłącznie osoby powyżej 18 lat.' },
    { q: 'Jak daleko jest plaża?', a: 'Dom Miro jest 150 m, a Dom Dali 200 m od bezpłatnej plaży Złotego Brzegu (Aranypart). Sklep 100 m, przystanek 50 m.' },
    { q: 'Czy okolica jest cicha?', a: 'Tak. Domy znajdują się w cichej, zielonej części Siófoku na Złotym Brzegu (Aranypart), z dala od imprezowej dzielnicy (promenada Petőfiego). Cisza nocna od 22:00.' },
    { q: 'Jak dojechać bez samochodu?', a: 'Pociągiem: z Budapesztu kursują bezpośrednie pociągi. Najbliższa stacja to Siófok-Szabadifürdő, ok. 15 minut pieszo. Z dworca głównego w Siófoku ok. 15 minut komunikacją miejską. Przystanek lokalnego autobusu jest kilkadziesiąt metrów od domów. W Siófoku można też wypożyczyć hulajnogę.' },
    { q: 'Gdzie można zrobić zakupy i zjeść?', a: 'Mały sklep spożywczy jest 100 m od nas. Bary i restauracje są na plaży Aranypart, a większe supermarkety kilka minut samochodem. Zakupy można też zamówić online z dostawą: Tesco online i Kifli.hu dowożą do Siófoku.' },
    { q: 'Które apartamenty są na parterze?', a: 'Parter: Żółty, Brązowy (Dom Miro), Czerwone Studio i Zielony (Dom Dali). Piętro: Szary, Niebieski (Dom Miro), Beżowy i Fioletowy (Dom Dali). Jeśli schody są problemem, prosimy wybrać apartament na parterze.' },
    { q: 'Czy można palić?', a: 'W apartamentach nie. Palenie tylko na tarasie, przy zamkniętych drzwiach i z popielniczką.' },
    { q: 'Czy jest grill i plac zabaw?', a: 'Tak, w obu domach jest wspólny grill ogrodowy, w Domu Miro plac zabaw, w obu piaskownica. Prosimy zostawić grill czysty po użyciu, korzystać z placu zabaw zgodnie z przeznaczeniem i odkładać zabawki na miejsce.' },
    { q: 'Czy jest suszarka do włosów i żelazko?', a: 'Suszarka jest w każdym apartamencie, żelazko na życzenie.' },
    { q: 'Czy są ręczniki plażowe i parasole?', a: 'Ręczników plażowych ani parasoli nie zapewniamy, prosimy zabrać własne.' },
    { q: 'Czy jest kaucja lub opłata za sprzątanie?', a: 'Nie. Nie pobieramy kaucji i nie ma osobnej opłaty za sprzątanie.' },
    { q: 'Czy mogę dostać fakturę na firmę?', a: 'Tak, fakturę na firmę wystawiamy, prosimy tylko zgłosić to wcześniej.' },
    { q: 'Gdzie przechowywać rowery? Czy można ładować auto elektryczne?', a: 'Na rowery jest miejsce. Niestety nie ma żadnej możliwości ładowania auta elektrycznego.' },
    { q: 'Czy można zorganizować imprezę lub wieczór kawalerski?', a: 'Nie. Wieczory kawalerskie, panieńskie i imprezy nie są możliwe; nasze domy służą rodzinom i osobom szukającym spokoju.' },
    { q: 'Czy jest kawa, cukier i sól?', a: 'Tak, na powitanie czeka kawa, cukier i sól.' },
  ],
  sk: [
    { q: 'Je tam recepcia?', a: 'Nie. Sme samostatné apartmánové domy bez 24-hodinovej recepcie a v dome nebývame. Pri príchode a odchode sa stretneme osobne, počas pobytu sme k dispozícii telefonicky (+36 70 540 1107).' },
    { q: 'V akých jazykoch sa dohovoríme?', a: 'Telefonicky s vami radi hovoríme po maďarsky, anglicky alebo nemecky.' },
    { q: 'Ako môžem rezervovať?', a: 'Online na stránke Rezervácia, telefonicky (+36 70 540 1107) alebo e-mailom (apartmanhazaksiofok@gmail.com). Nájdete nás aj na Booking.com, Airbnb a Szallas.hu. Pri priamej rezervácii je rezervácia potvrdená po prijatí 50 % zálohy.' },
    { q: 'Aké sú storno podmienky?', a: `${b.cancelDesc}. Lehoty sa počítajú odo dňa príchodu.` },
    { q: 'Ako sa dá platiť?', a: 'Bankovým prevodom alebo v hotovosti, v HUF alebo EUR. Pri prevode v eurách treba pre dobu spracovania uhradiť celú sumu najneskôr 5 dní pred príchodom. Platobný terminál nemáme. Pri platbe v hotovosti v eurách vydávame len vo forintoch.' },
    { q: 'Prijímate kartu SZÉP?', a: 'Áno, kartu OTP SZÉP. Platí sa online (terminál nie je) a celú sumu je potrebné uhradiť najneskôr 3 dni pred príchodom.' },
    { q: 'Koľko je turistický poplatok?', a: `750 HUF alebo 2,5 EUR na osobu a noc, len nad 18 rokov. Platí sa pri príchode alebo vopred, v hotovosti alebo prevodom; kartou SZÉP sa platiť nedá. Podľa zákona hostí pri príchode registrujeme v systéme vendegem.hu – hostia nad 18 rokov, prosím, majte pri sebe doklad totožnosti a potvrdenie o pobyte.` },
    { q: 'Kedy je príchod a odchod?', a: 'Príchod 15:00–18:00, odchod 10:00–11:00. Nebývame na mieste a apartmán odovzdávame aj preberáme osobne, preto nám vopred, najneskôr ráno v deň príchodu, oznámte približný čas príchodu a pol hodiny pred príchodom sa ozvite telefonicky alebo e-mailom. Aj čas odchodu prosíme dohodnúť vopred. Skorší príchod len po dohode.' },
    { q: 'Aký je minimálny pobyt?', a: `${b.preseason}: ${b.preseasonDesc} ${b.highseason}: ${b.highseasonDesc} ${b.postseason}: ${b.postseasonDesc}` },
    { q: 'Kde sa dá parkovať?', a: 'Dom Miro: jedno auto na apartmán v záhrade. Ďalšie autá na bezplatných miestach pred domom, ak sú voľné.\nDom Dali: podľa poradia príchodu – jedno veľké auto pri plote na ulici, dve stredné a jedno malé auto v záhrade. Pri viacerých autách sa dá parkovať v okolitých uliciach (zadarmo, okrem miest so zákazovou značkou).\nHostia Červeného štúdia (Piros) parkujú zadarmo na ulici a v okolitých uliciach.' },
    { q: 'Môžem prísť so zvieraťom?', a: 'Áno, s jedným stredne veľkým psom alebo mačkou (max. 15 kg) na apartmán, po predchádzajúcom nahlásení. Príplatok: 1 500 HUF/deň. V záhrade musí byť pes na vôdzke a potrebu vykonáva mimo záhrady. Na blízku pláž môže tam, kde to značka povoľuje.' },
    { q: 'Čo je v apartmáne?', a: 'Vybavená kuchyňa (elektrická varná doska, mikrovlnka, chladnička, kanvica, moka kávovar, riad), posteľná bielizeň, uteráky, čistiace prostriedky, smart TV a bezplatné WiFi.', equipment: true },
    { q: 'Aké sú postele?', a: 'Postele typu váľanda so stredne tvrdým matracom. Kde je pri apartmáne uvedená prístelka, ide o rozkladaciu posteľ v obývačke.' },
    { q: 'Je tam práčka?', a: 'Práčka je v Zelenom a Žltom apartmáne. Pri pobyte od dvoch týždňov vieme za príplatok zabezpečiť pranie.' },
    { q: 'Je k dispozícii TV a internet?', a: 'Áno, v každom apartmáne je smart TV, kde sa môžete prihlásiť do vlastného streamingového účtu (napr. Netflix), a bezplatné WiFi.' },
    { q: 'Je posteľná bielizeň a uteráky?', a: 'Áno, pre každého hosťa. Pri pobyte dlhšom ako týždeň ich na požiadanie týždenne vymeníme.' },
    { q: 'Je tam klimatizácia?', a: 'Áno, každý apartmán má klimatizáciu (chladenie aj kúrenie) a WiFi.' },
    { q: 'Máte detskú postieľku a stoličku na kŕmenie?', a: 'Áno, v obmedzenom počte: detská postieľka, stolička na kŕmenie, stupienok, redukcia na WC, deka a plachta. Zadarmo, prosíme, uveďte pri rezervácii.' },
    { q: 'Platí sa za deti?', a: 'Nie. Apartmány majú pevnú cenu, nepočítame na osobu. Príplatok je len za osobu spiacu na prístelke (detská postieľka je zadarmo) a za domáce zvieratá. Turistický poplatok platia iba hostia nad 18 rokov.' },
    { q: 'Ako ďaleko je pláž?', a: 'Dom Miro je 150 m a Dom Dali 200 m od bezplatnej pláže Zlatý breh (Aranypart). Obchod 100 m, zastávka 50 m.' },
    { q: 'Je okolie tiché?', a: 'Áno. Domy sú v tichej, zelenej časti Siófoku na Zlatom brehu (Aranypart), ďaleko od rušnej párty štvrte (Petőfiho promenáda). Nočný kľud od 22:00.' },
    { q: 'Ako sa k vám dostanem bez auta?', a: 'Vlakom: z Budapešti jazdia priame vlaky. Najbližšia stanica je Siófok-Szabadifürdő, asi 15 minút pešo. Z hlavnej stanice Siófok asi 15 minút mestskou dopravou. Zastávka miestneho autobusu je pár desiatok metrov od domov. V Siófoku si môžete požičať aj kolobežku.' },
    { q: 'Kde sa dá nakúpiť a najesť?', a: 'Malé potraviny sú 100 m od nás. Bufety a reštaurácie sú na pláži Aranypart, väčšie supermarkety pár minút autom. Nákup si môžete objednať aj online s doručením: Tesco online aj Kifli.hu doručujú do Siófoku.' },
    { q: 'Ktoré apartmány sú na prízemí?', a: 'Prízemie: Žltý, Hnedý (Dom Miro), Červené štúdio a Zelený (Dom Dali). Poschodie: Sivý, Modrý (Dom Miro), Béžový a Fialový (Dom Dali). Ak sú pre vás schody problém, vyberte si apartmán na prízemí.' },
    { q: 'Môže sa fajčiť?', a: 'V apartmánoch nie. Fajčiť sa dá len na terase, pri zatvorených dverách a s popolníkom.' },
    { q: 'Je tam gril a ihrisko?', a: 'Áno, oba domy majú spoločný záhradný gril, Dom Miro ihrisko, oba pieskovisko. Prosíme, nechajte gril po použití čistý, ihrisko používajte na určený účel a hračky upracte.' },
    { q: 'Je k dispozícii fén a žehlička?', a: 'Fén je v každom apartmáne, žehličku poskytneme na požiadanie.' },
    { q: 'Sú k dispozícii plážové uteráky a slnečníky?', a: 'Plážové uteráky ani slnečníky neposkytujeme, prosíme, prineste si vlastné.' },
    { q: 'Platí sa záloha alebo poplatok za upratovanie?', a: 'Nie. Zálohu nežiadame a samostatný poplatok za upratovanie nie je.' },
    { q: 'Môžem dostať faktúru na firmu?', a: 'Áno, faktúru na firmu vystavíme, len nám to prosím oznámte vopred.' },
    { q: 'Kde môžem nechať bicykle? Dá sa nabiť elektromobil?', a: 'Pre bicykle je miesto. Elektromobil sa, žiaľ, nabiť nedá nijakým spôsobom.' },
    { q: 'Môžeme usporiadať párty alebo rozlúčku so slobodou?', a: 'Nie. Rozlúčky so slobodou a domáce párty nie sú možné; naše domy slúžia rodinám a hosťom, ktorí hľadajú pokoj.' },
    { q: 'Je v apartmáne káva, cukor a soľ?', a: 'Áno, na privítanie vás čaká káva, cukor a soľ.' },
  ],
}[lang]);

export const FaqSection = ({ lang, t, onEquipment }) => {
  const [open, setOpen] = useState(0);
  const ft = FAQ_TEXT[lang] || FAQ_TEXT.hu;
  const items = faqItems(T_LANG(lang), t.booking);
  return (
    <div className="section-pad" style={{ maxWidth: 860, margin: '0 auto', padding: '0 24px 60px' }}>
      <div style={{ textAlign: 'center', marginBottom: 36 }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>❓</div>
        <h2 style={{ fontFamily: 'var(--heading)', fontSize: 36, color: '#1a2a3a' }}>{ft.title}</h2>
        <p style={{ fontFamily: 'var(--body)', fontSize: 16, color: '#777', marginTop: 8 }}>{ft.desc}</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map((it, i) => {
          const isOpen = open === i;
          return (
            <div key={it.q} style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 16px rgba(0,0,0,.04)', overflow: 'hidden' }}>
              <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', padding: '18px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, fontFamily: 'var(--heading)', fontSize: 17, fontWeight: 700, color: '#1a2a3a' }}>
                <span>{it.q}</span>
                <span style={{ fontSize: 22, color: '#2e86c1', transform: isOpen ? 'rotate(45deg)' : 'none', transition: 'transform .2s', flexShrink: 0 }}>+</span>
              </button>
              {isOpen && (
                <div style={{ padding: '0 22px 20px', fontFamily: 'var(--body)', fontSize: 15, color: '#555', lineHeight: 1.7 }}>
                  {it.a.split('\n').map((p) => <p key={p} style={{ marginBottom: 6 }}>{p}</p>)}
                  {it.equipment && <button onClick={onEquipment} style={{ marginTop: 8, padding: '10px 20px', background: '#1a5276', color: '#fff', border: 'none', borderRadius: 10, fontFamily: 'var(--body)', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>{ft.equipment}</button>}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <p style={{ textAlign: 'center', fontFamily: 'var(--body)', fontSize: 15, color: '#777', marginTop: 28 }}>{ft.more} 📞 +36 70 540 1107</p>
    </div>
  );
};

const T_LANG = (lang) => (['hu', 'en', 'de', 'pl', 'sk'].includes(lang) ? lang : 'hu');
