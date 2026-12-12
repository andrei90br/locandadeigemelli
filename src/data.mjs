// Dati del sito. Le foto degli appartamenti sono in assets/img/appartamenti/<slug>/
// (file <stanza>-NN.webp a 2000px + <stanza>-NN-sm.webp a 900px, creati da scripts/foto.py).
// Foto di ristorante e locale in assets/img/ristorante/ (scripts/foto-ristorante.py, foto di Andrei 2026-12).
// Resta da locandaelisa.it solo la foto del giardino (non ancora fotografato).
import { readdirSync } from 'node:fs';

export const SITE_URL = 'https://locandadeigemelli.com/';
// Menu in PDF (copia del file di Andrei senza i metadati di Canva).
export const MENU_PDF = 'assets/menu/menu-locanda-dei-gemelli.pdf';
export const REQUEST_EMAIL = 'lalocandadeigemelli@gmail.com';
// Indirizzo dei moduli: codice casuale di FormSubmit al posto dell'email (non si legge l'indirizzo Gmail nel codice della pagina).
export const FORM_ACTION = 'https://formsubmit.co/13802eca47949a67250f250a5d93c320';
// Cellulare per le richieste di tavolo su WhatsApp (da Andrei, 2026-11-28).
export const WHATSAPP = { number: '393289839761', display: '+39 328 983 9761' };
// Numeri da chiamare (pulsanti tel:): fisso (da Andrei, 2026-11-30) e cellulare (lo stesso di WhatsApp).
export const PHONE = { tel: '+390463812059', display: '+39 0463 812059' };
export const MOBILE = { tel: '+' + WHATSAPP.number, display: WHATSAPP.display };
// Scheda Google Business Profile "La Locanda dei Gemelli" (CID dalla scheda creata il 2026-11-26).
export const GOOGLE_PLACE_URL = 'https://maps.google.com/?cid=524019156597058033';
export const MAPS_URL = GOOGLE_PLACE_URL;
// Profili social (da Andrei, 2026-11-30; URL puliti dai parametri di tracciamento).
export const SOCIAL = [
  { name: 'Facebook', url: 'https://www.facebook.com/people/La-Locanda-Dei-Gemelli/pfbid0P2SJvTKxgaPohjo9fnf8etfcXcdgTrQbkbUKcnbrq4kftDn2DyJ95HkeeyTLFfEwl/' },
  { name: 'Instagram', url: 'https://www.instagram.com/lalocandadeigemelli/' },
];
// Mappa incorporata (caricata solo al clic, per non installare cookie Google senza consenso).
export const MAP_EMBED_URL = 'https://maps.google.com/maps?q=La+Locanda+dei+Gemelli%2C+Via+Campiglio+59%2C+38025+Dimaro+TN&z=15&output=embed';
export const DIRECTIONS_URL = 'https://www.google.com/maps/dir/?api=1&destination=La+Locanda+dei+Gemelli%2C+Via+Campiglio+59%2C+38025+Dimaro+TN';

// Dati legali (visura camerale) e CIN (Codice Identificativo Nazionale) degli appartamenti.
export const LEGAL = {
  company: 'Bulla Brothers S.a.s. di Manushaqe Bulla & C.',
  address: 'Via Milano 13, 38027 Malè (TN)',
  vat: '02857660225',
  rea: 'TN-254820',
  pec: 'bullabrothers@legalmail.it',
  cin: 'IT022233B4DXV4FKKX',
};

export const LANGS = [
  { code: 'it', path: '', label: 'IT' },
  { code: 'en', path: 'en/', label: 'EN' },
  { code: 'de', path: 'de/', label: 'DE' },
  { code: 'pl', path: 'pl/', label: 'PL' },
];

const SRC = 'https://locandaelisa.it/wp-content/uploads/';
const up = (list, dir) => list.map((f) => SRC + dir + f);

export const IMG = {
  hero: 'assets/img/ristorante/locale-bar.webp',
  restaurant: 'assets/img/ristorante/piatto-strangolapreti.webp',
  dine: 'assets/img/ristorante/piatto-tagliata.webp',
  kitchen: 'assets/img/ristorante/cucina-mamma.webp',
  pizza: 'assets/img/ristorante/pizza.webp',
  takeaway: 'assets/img/ristorante/piatto-hamburger-sm.webp',
  garden: SRC + '2022/07/servizio-giardino-eventi.jpg',
  products: 'assets/img/ristorante/piatto-risotto-alto-sm.webp',
  stay: 'assets/img/appartamenti/golden/cucina-02.webp',
  illustration: 'assets/img/prodotti-genuini.jpg',
  // Foto invernali: Giorgio Galeotti, Wikimedia Commons, CC BY 4.0 (credito in pagina Val di Sole)
  skiMap: 'assets/img/val-di-sole/mappa-piste-skiarea-campiglio.webp',
  winterSlope: 'assets/img/val-di-sole/inverno-pista-seggiovia.webp',
  winterHero: 'assets/img/val-di-sole/inverno-brenta-malghet-aut.webp',
};

// Galleria della pagina ristorante (la prima è grande). Didascalie in i18n restaurant.photos.alt.
export const RESTAURANT_GALLERY = ['pizza-tavola', 'piatto-risotto', 'piatto-salmone', 'locale-sala', 'piatto-strangolapreti-alto',
  'piatto-tagliata-alto', 'locale-bancone', 'pizza-alto', 'piatto-hamburger-alto', 'locale-angolo', 'cucina-forno-pizza', 'locale-tappi', 'locale-sala-quadro']
  .map((n) => ({ key: n, src: `assets/img/ristorante/${n}.webp`, thumb: `assets/img/ristorante/${n}-sm.webp` }));

// Ordine delle foto in galleria: per tipo di stanza, poi per numero.
const ROOM_ORDER = ['salotto', 'soggiorno', 'cucina', 'stanza-1', 'stanza-2', 'stanza-3', 'bagno', 'entrata', 'corridoio'];
const roomOf = (f) => ROOM_ORDER.find((r) => f.startsWith(r)) || 'altro';
// Foto di un appartamento lette dalla cartella; `cover` = foto da mettere per prima (copertina).
function photos(slug, cover) {
  const dir = `assets/img/appartamenti/${slug}/`;
  const names = readdirSync(dir)
    .filter((f) => f.endsWith('.webp') && !f.endsWith('-sm.webp'))
    .map((f) => f.replace('.webp', ''))
    .sort((a, b) => ROOM_ORDER.indexOf(roomOf(a)) - ROOM_ORDER.indexOf(roomOf(b)) || a.localeCompare(b));
  if (cover) names.unshift(...names.splice(names.indexOf(cover), 1));
  return names.map((n) => ({ src: dir + n + '.webp', thumb: dir + n + '-sm.webp', room: roomOf(n).replace(/-\d$/, '') }));
}

// rooms = chiave delle traduzioni in apartments.rooms
export const APARTMENTS = [
  { slug: 'jonagold', name: 'Jonagold', size: 46, beds: 4, rooms: 'dbl2', cover: 'salotto-02' },
  { slug: 'pink-lady', name: 'Pink Lady', size: 46, beds: 4, rooms: 'dblBunk', cover: 'soggiorno-01' },
  { slug: 'renetta', name: 'Renetta', size: 46, beds: 4, rooms: 'dblSofa', cover: 'cucina-01' },
  { slug: 'fuji', name: 'Fuji', size: 46, beds: 4, rooms: 'dblBunk', cover: 'stanza-1-01' },
  { slug: 'golden', name: 'Golden', size: 60, beds: 6, rooms: 'dblBunkSofa', cover: 'cucina-02' },
  { slug: 'morgana', name: 'Morgana', size: 60, beds: 7, rooms: 'dblBunkSingleSofa', cover: 'salotto-01' },
].map((a) => ({ ...a, photos: photos(a.slug, a.cover) }));

// Pagine: chiave -> percorso (uguale in tutte le lingue)
export const PAGES = {
  home: '',
  apartments: 'appartamenti/',
  restaurant: 'ristorante/',
  menu: 'ristorante/menu/',
  valdisole: 'val-di-sole/',
  request: 'richiesta/',
  privacy: 'privacy/',
};
