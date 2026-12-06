// Alle Inhalte des Mockups sind frei erfunden (fiktiver Betrieb «Feinkorn»).
// Bilder: Unsplash (https://unsplash.com/license), per URL eingebunden.

const unsplash = (id: string, width = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`

export const images = {
  hero: unsplash('photo-1555507036-ab1f4038808a', 1800),
  heroSmall: unsplash('photo-1541167760496-1628856ab772', 900),
  bakery: unsplash('photo-1586765501019-cbe3973ef8fa', 1000),
  coffee: unsplash('photo-1497636577773-f1231844b336', 1000),
  lunch: unsplash('photo-1565546351602-100c37e08e0e', 1000),
  brunch: unsplash('photo-1565548256460-392ca7bd3633', 1400),
  interior: unsplash('photo-1521017432531-fbd92d768814', 1400),
  pastries: unsplash('photo-1483695028939-5bb13f8648b0', 1000),
}

export const business = {
  name: 'Feinkorn',
  tagline: 'Backstube · Kaffeebar · Mittagstisch',
  street: 'Kornplatz 4',
  city: '8000 Musterstadt',
  phoneDisplay: '044 000 00 00',
  phoneHref: 'tel:+41440000000',
  email: 'hallo@feinkorn.example',
  mapsHref: 'https://www.openstreetmap.org/',
}

// Index 0 = Sonntag (wie Date.getDay())
export type DayHours = { label: string; short: string; open: string | null; close: string | null }

export const openingHours: DayHours[] = [
  { label: 'Sonntag', short: 'So', open: '08:00', close: '15:00' },
  { label: 'Montag', short: 'Mo', open: '06:30', close: '18:30' },
  { label: 'Dienstag', short: 'Di', open: '06:30', close: '18:30' },
  { label: 'Mittwoch', short: 'Mi', open: '06:30', close: '18:30' },
  { label: 'Donnerstag', short: 'Do', open: '06:30', close: '18:30' },
  { label: 'Freitag', short: 'Fr', open: '06:30', close: '18:30' },
  { label: 'Samstag', short: 'Sa', open: '07:00', close: '17:00' },
]

export const navLinks = [
  { href: '#angebot', label: 'Angebot' },
  { href: '#mittag', label: 'Mittagstisch' },
  { href: '#karte', label: 'Karte' },
  { href: '#brunch', label: 'Brunch' },
  { href: '#events', label: 'Events' },
  { href: '#besuch', label: 'Besuch' },
]

export const offers = [
  {
    kicker: '01 · Backstube',
    title: 'Brot mit Zeit',
    text: 'Sauerteig mit 36 Stunden Teigruhe, Dinkel aus der Region und Gipfeli, die um fünf Uhr früh aus dem Ofen kommen.',
    image: images.bakery,
    alt: 'Frisch gebackene Brotlaibe auf einem Holztisch',
  },
  {
    kicker: '02 · Kaffeebar',
    title: 'Kaffee mit Herkunft',
    text: 'Wechselnde Single-Origin-Bohnen aus einer kleinen Rösterei, als Espresso, Filter oder Flat White – auch zum Mitnehmen.',
    image: images.coffee,
    alt: 'Cappuccino mit Latte Art in einer Tasse',
  },
  {
    kicker: '03 · Mittagstisch',
    title: 'Mittag mit Saison',
    text: 'Jeden Werktag zwei frisch gekochte Menüs, eines davon vegetarisch – mit Salat oder Suppe und hausgemachtem Brot.',
    image: images.lunch,
    alt: 'Angerichteter Teller mit warmem Mittagsgericht',
  },
]

export type LunchDay = {
  day: string
  short: string
  date: string
  classic: { name: string; detail: string }
  veggie: { name: string; detail: string }
}

export const lunchPrices = { classic: 'CHF 22.50', veggie: 'CHF 20.50' }

export const lunchWeek: LunchDay[] = [
  {
    day: 'Montag', short: 'Mo', date: '07.12.',
    classic: { name: 'Poulet-Saltimbocca', detail: 'Salbeijus, Rosmarin-Polenta, Ofengemüse' },
    veggie: { name: 'Kürbis-Risotto', detail: 'Geröstete Kerne, Bergkäse, Salbeibutter' },
  },
  {
    day: 'Dienstag', short: 'Di', date: '08.12.',
    classic: { name: 'Rindsragout', detail: 'Rotweinsauce, Kartoffelstock, glasierte Rüebli' },
    veggie: { name: 'Linsen-Dal', detail: 'Kokosmilch, Basmati, Joghurt-Minz-Dip' },
  },
  {
    day: 'Mittwoch', short: 'Mi', date: '09.12.',
    classic: { name: 'Zander im Kräutermantel', detail: 'Zitronen-Beurre-blanc, Wildreis, Spinat' },
    veggie: { name: 'Gnocchi alla Sorrentina', detail: 'Tomate, Büffelmozzarella, Basilikum' },
  },
  {
    day: 'Donnerstag', short: 'Do', date: '10.12.',
    classic: { name: 'Schweinsfilet', detail: 'Pilzrahm, hausgemachte Nudeln, Rosenkohl' },
    veggie: { name: 'Gefüllte Peperoni', detail: 'Couscous, Feta, Harissa-Joghurt' },
  },
  {
    day: 'Freitag', short: 'Fr', date: '11.12.',
    classic: { name: 'Fish & Chips', detail: 'Bierteig, Erbsenpüree, Tartarsauce' },
    veggie: { name: 'Wintergemüse-Curry', detail: 'Süsskartoffel, Kichererbsen, Jasminreis' },
  },
]

export type MenuItem = { name: string; note?: string; price: string; tag?: string }
export type MenuCategory = { id: string; label: string; items: MenuItem[] }

export const menu: MenuCategory[] = [
  {
    id: 'kaffee',
    label: 'Kaffee & Tee',
    items: [
      { name: 'Espresso', note: 'Single Origin, wechselnd', price: '4.20' },
      { name: 'Cappuccino', price: '5.40' },
      { name: 'Flat White', note: 'Doppelter Ristretto', price: '5.80', tag: 'Beliebt' },
      { name: 'Filterkaffee', note: 'Handgebrüht, V60', price: '5.20' },
      { name: 'Hafer-Latte', note: 'Haferdrink aus der Schweiz', price: '6.20' },
      { name: 'Chai Latte', note: 'Hausgemachter Gewürzsirup', price: '6.00' },
    ],
  },
  {
    id: 'backwaren',
    label: 'Backwaren',
    items: [
      { name: 'Buttergipfeli', price: '2.40', tag: 'Frisch ab 06:30' },
      { name: 'Pain au Chocolat', price: '3.20' },
      { name: 'Zimtschnecke', note: 'Kardamom & Orangenzeste', price: '4.50' },
      { name: 'Dinkel-Sauerteig', note: '500 g, 36 h Teigruhe', price: '7.80' },
      { name: 'Roggen-Walnuss', note: '600 g', price: '8.60' },
      { name: 'Saisonale Tarte', note: 'Pro Stück', price: '6.50' },
    ],
  },
  {
    id: 'kleines',
    label: 'Frühstück & Snacks',
    items: [
      { name: 'Feinkorn-Frühstück', note: 'Brotkorb, Butter, Konfitüre, Ei, Kaffee', price: '16.50' },
      { name: 'Avocado-Toast', note: 'Sauerteig, Limette, Chili, pochiertes Ei', price: '15.80', tag: 'Vegi' },
      { name: 'Birchermüesli', note: 'Hausgemacht, Beeren, Haselnuss', price: '9.50' },
      { name: 'Focaccia-Sandwich', note: 'Rohschinken, Rucola, Parmesan', price: '12.80' },
      { name: 'Tagessuppe', note: 'Mit Brot', price: '9.00' },
    ],
  },
]

export const brunch = {
  day: 'Jeden Sonntag',
  time: '09:00 – 14:00',
  price: 'CHF 39',
  kids: 'Kinder bis 12 Jahre: CHF 2 pro Lebensjahr',
  includes: [
    'Brot- und Gipfelikorb aus der eigenen Backstube',
    'Regionale Käse- und Fleischauswahl',
    'Eierspeisen à la minute',
    'Saisonale Salate, Bowls und Süsses',
    'Kaffee, Tee und frisch gepresster Orangensaft',
  ],
}

export const events = [
  {
    day: '13',
    month: 'Dez',
    title: 'Adventsbacken für Kinder',
    time: '14:00 – 16:00',
    text: 'Guetzli ausstechen, verzieren und mit nach Hause nehmen. Für Kinder von 5 bis 11 Jahren.',
    label: 'Anmeldung nötig',
  },
  {
    day: '18',
    month: 'Dez',
    title: 'Glühwein & Jazz am Abend',
    time: '18:00 – 21:30',
    text: 'Ein Trio spielt Jazz-Standards, dazu Glühwein, Punsch und warme Flammkuchen aus dem Ofen.',
    label: 'Eintritt frei',
  },
  {
    day: '10',
    month: 'Jan',
    title: 'Sauerteig-Workshop',
    time: '09:00 – 12:30',
    text: 'Vom Ansatz bis zum eigenen Laib: Unser Bäckermeister zeigt, worauf es beim Sauerteig ankommt.',
    label: 'CHF 85 inkl. Starter',
  },
]

export const stats = [
  { value: '36 h', label: 'Teigruhe für jeden Sauerteig' },
  { value: '04:30', label: 'Ofenstart in der Backstube' },
  { value: '100 %', label: 'Mehl aus Mühlen im Umkreis von 50 km' },
]
