'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatedSection } from './AnimatedSection';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Leaf,
  Phone,
  Plus,
  ShoppingBag,
  Star,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/* DATA                                                                 */
/* ------------------------------------------------------------------ */
type Category = 'entrees' | 'plats' | 'desserts';
type Dish = { id: string; cat: Category; name: string; desc: string; dietary?: string; img?: string };

const CAT_LABEL: Record<Category, string> = { entrees: 'Entrée', plats: 'Plat', desserts: 'Dessert' };

const CATEGORIES: { id: 'all' | Category; label: string }[] = [
  { id: 'all', label: 'Tout' },
  { id: 'entrees', label: 'Entrées' },
  { id: 'plats', label: 'Plats' },
  { id: 'desserts', label: 'Desserts' },
];

const menu = (id: string) => `/traiteur/nos-menus/${id}.jpeg`;
const hata = (sub: string, id: string) => `/traiteur/nos-menus/Menu_Gourmand_du_Monde_Images/${sub}/${id}.jpeg`;
const dishImg = (d: Dish) => d.img ?? menu(d.id);

const DISHES: Dish[] = [
  { id: 'millefeuille-foie-gras', cat: 'entrees', name: "Mille-feuille de pain d'épices & foie gras", desc: 'Foie gras, chutney de fruits rouges' },
  { id: 'tartare-poisson', cat: 'entrees', name: 'Tartare de poisson du moment', desc: 'Avocat, fruit de la passion, tuile croustillante' },
  { id: 'boeuf-marine-asiatique', cat: 'entrees', name: 'Fine tranche de bœuf marinée', desc: 'Façon asiatique, juste saisie' },
  { id: 'lambi-epices-creoles', cat: 'entrees', name: 'Lambi aux épices créoles', desc: 'Mariné et cuisiné à l\u2019antillaise' },
  { id: 'oeuf-poche-poireaux', cat: 'entrees', name: 'Œuf poché & tombée de poireaux', desc: 'Fondant de poireaux, assaisonnement délicat', dietary: 'Végétarien' },
  { id: 'veloute-potimarron', cat: 'entrees', name: 'Velouté de potimarron', desc: 'Crème onctueuse, notes toastées', dietary: 'Végétarien' },
  { id: 'tataki-thon-rouge', cat: 'entrees', name: 'Tataki de thon rouge', desc: 'Sésame, assaisonnement asiatique' },
  { id: 'maki-volaille-pistache', cat: 'entrees', name: 'Maki de volaille à la pistache', desc: 'Volaille fondante, pistache torréfiée' },
  { id: 'tarte-sesame', cat: 'entrees', name: 'Tarte fine panée au sésame', desc: 'Graines de sésame, garniture du moment' },
  { id: 'creation-03', cat: 'entrees', name: 'Croustillants de gambas', desc: 'Basilic frais, julienne de légumes croquants' },
  { id: 'creation-06', cat: 'entrees', name: 'Cromesquis dorés', desc: 'Cœur fondant, purée de poivron doux' },
  /* Menu Gourmand du Monde — cheffe Hata */
  { id: 'hata-verrines', cat: 'entrees', name: 'Assortiment de verrines gourmandes', desc: 'Amuse-bouches colorés pour lancer le vin d\u2019honneur', img: hata('01_Amuse-bouches', '01_assortiment-de-verrines-visuel-collectif') },
  { id: 'hata-creme-carotte', cat: 'entrees', name: 'Crème de carotte au cumin', desc: 'Kefta de bœuf oriental', img: hata('02_Entrees', '02_creme-de-carotte-au-cumin-kefta-de-buf-oriental') },
  { id: 'hata-millefeuille-legumes', cat: 'entrees', name: 'Mille-feuille de légumes', desc: 'Légumes de saison, feuilles croquantes', dietary: 'Végétarien', img: hata('02_Entrees', '03_mille-feuille-de-legumes') },
  { id: 'hata-pastels-thon', cat: 'entrees', name: 'Pastels au thon', desc: 'Beignets croustillants, spécialité du Cap-Vert', img: hata('02_Entrees', '04_pastels-au-thon') },
  { id: 'hata-salade-cesar', cat: 'entrees', name: 'Salade César', desc: 'Poulet, parmesan, sauce César maison', img: hata('02_Entrees', '05_salade-cesar') },
  { id: 'hata-foie-gras', cat: 'entrees', name: 'Foie gras maison', desc: 'Mi-cuit à la maison, chutney de saison', img: hata('02_Entrees', '07_foie-gras-maison') },
  { id: 'hata-tartare-crevettes', cat: 'entrees', name: 'Tartare de crevettes, mangue & avocat', desc: 'Fraîcheur exotique, mangue fondante', img: hata('02_Entrees', '08_tartare-de-crevettes-mangue-avocat') },
  { id: 'hata-carpaccio-poisson', cat: 'entrees', name: 'Carpaccio de poisson', desc: 'Marinade citron vert, huile d\u2019olive', img: hata('02_Entrees', '09_carpaccio-de-poisson') },
  { id: 'assiette-creole', cat: 'plats', name: 'Assiette gourmande créole', desc: 'Saveurs d\u2019ailleurs dressées à l\u2019assiette' },
  { id: 'saumon-marine-mi-cuit', cat: 'plats', name: 'Dos de saumon mariné mi-cuit', desc: 'Marinade maison, cuisson nacrée' },
  { id: 'filet-veau-cremeux', cat: 'plats', name: 'Filet de veau crémeux', desc: 'Recette signature de Béatrice' },
  { id: 'paleron-boeuf-carottes', cat: 'plats', name: 'Paleron de bœuf aux carottes', desc: 'Mijotage fondant, nouvelle recette' },
  { id: 'magret-canard-plantain', cat: 'plats', name: 'Magret de canard rôti', desc: 'Mousseline de banane plantain' },
  { id: 'pave-rumsteck', cat: 'plats', name: 'Pavé de rumsteck', desc: 'Saisi à la minute, sauce au choix' },
  { id: 'pluma-iberique', cat: 'plats', name: 'Pluma ibérique', desc: 'Pièce noble, cuisson rosée' },
  { id: 'selle-agneau', cat: 'plats', name: 'Selle d\u2019agneau', desc: 'Rôtie au romarin, jus d\u2019agneau' },
  { id: 'seche-grillee-antillaise', cat: 'plats', name: 'Sèche grillée à l\u2019antillaise', desc: 'Marinade créole, grillade minute' },
  { id: 'mikado-gambas-basilic', cat: 'plats', name: 'Mikado de gambas au basilic', desc: 'Gambas snackées, parfum de basilic' },
  { id: 'creation-04', cat: 'plats', name: 'Encornets poêlés', desc: 'Artichauts, olives, condiment méditerranéen' },
  { id: 'creation-10', cat: 'plats', name: 'Suprême de volaille', desc: 'Crumble de tomates confites, jus corsé' },
  /* Menu Gourmand du Monde — cheffe Hata */
  { id: 'hata-souris-agneau', cat: 'plats', name: 'Souris d\u2019agneau caramélisée', desc: 'Confite lentement, jus corsé', img: hata('03_Plats_principaux', '10_souris-dagneau-caramelisee') },
  { id: 'hata-cabillaud', cat: 'plats', name: 'Cabillaud rôti à la moutarde', desc: 'Croûte de moutarde à l\u2019ancienne', img: hata('03_Plats_principaux', '12_cabillaud-roti-a-la-moutarde') },
  { id: 'hata-thieb', cat: 'plats', name: 'Thiéb au poulet revisité', desc: 'Le riz sénégalais, version gastronomique', img: hata('03_Plats_principaux', '14_thieb-au-poulet-revisite') },
  { id: 'hata-crevette-curry', cat: 'plats', name: 'Crevettes au curry & lait de coco', desc: 'Curry doux, lait de coco onctueux', img: hata('03_Plats_principaux', '15_crevette-au-curry-lait-de-coco') },
  { id: 'hata-mafe', cat: 'plats', name: 'Mafé à base d\u2019arachide', desc: 'Plat signature du Sénégal, sauce onctueuse', img: hata('03_Plats_principaux', '16_mafe-a-base-darachide') },
  { id: 'hata-ballotine-chorizo', cat: 'plats', name: 'Ballotine de volaille au chorizo', desc: 'Farce relevée, jus de volaille', img: hata('03_Plats_principaux', '17_ballotine-de-volaille-au-chorizo') },
  { id: 'hata-yassa', cat: 'plats', name: 'Yassa poulet ou viande', desc: 'Marinade citron-oignons, spécialité sénégalaise', img: hata('03_Plats_principaux', '19_yassa-poulet-ou-viande') },
  { id: 'ecrin-chocolat-praline', cat: 'desserts', name: 'L\u2019écrin de chocolat & praliné', desc: 'Ganache chocolat, croustillant praliné' },
  { id: 'rose-des-amoureux', cat: 'desserts', name: 'La rose des amoureux', desc: 'Le dessert signature des mariés' },
  { id: 'rose-des-tropiques', cat: 'desserts', name: 'La rose des tropiques', desc: 'Fruits exotiques, fraîcheur florale', dietary: 'Végétarien' },
  { id: 'douceur-vanille-chocolat', cat: 'desserts', name: 'La douceur vanille & chocolat', desc: 'Le dessert préféré des enfants', dietary: 'Menu enfant' },
  /* Menu Gourmand du Monde — cheffe Hata */
  { id: 'hata-fromages', cat: 'plats', name: 'Plateau de fromages', desc: 'Sélection affinée, entre le plat et le dessert', img: hata('04_Fromages', '20_plateau-de-fromages') },
  { id: 'hata-cafe-gourmand', cat: 'desserts', name: 'Café gourmand & mignardises', desc: 'Mignardises maison servies en salle', img: hata('05_Desserts', '21_cafe-gourmand-mignardises') },
  /* Pièces de fin de banquet */
  { id: 'gateau-mariage-fleuri', cat: 'desserts', name: 'Gâteau de mariage fleuri', desc: 'Pièce montée fleurie, dressée au jardin', img: '/traiteur/nos-menus/gateau-mariage-fleuri.png' },
  { id: 'croquembouche-roses', cat: 'desserts', name: 'Croquembouche aux roses', desc: 'Choux caramélisés dans un écrin doré', img: '/traiteur/nos-menus/croquembouche-roses.png' },
];

const img = (id: string) => `/traiteur/${id}.webp`;

const SERVICES = [
  { title: "Le vin d'honneur", sub: 'Verrines, amuse-bouches et pièces salées pour lancer la fête', image: '/traiteur/vin-honneur.jpg', href: '#carte' },
  { title: 'Le dîner assis', sub: 'Entrée, plat et dessert dressés à la minute, servis encore chauds', image: '/traiteur/filet-veau.webp', href: '#carte' },
  { title: 'Les desserts', sub: 'Pièce montée, café gourmand et mignardises en finale mémorable', image: '/traiteur/desserts.jpg', href: '#carte' },
  { title: 'Le menu signature', sub: "Un menu imaginé avec vous, validé lors d'une dégustation privée", image: '/traiteur/nos-menus/millefeuille-foie-gras.jpeg', href: '#carte', isNew: true },
  { title: 'Le service en salle', sub: 'La même équipe cuisine et sert vos invités, du cocktail au digestif', image: '/traiteur/service-salle.jpg', href: '#brigade' },
  { title: 'La formule clé en main', sub: 'Organisation du mariage et traiteur orchestrés par une seule équipe', image: '/traiteur/arche.webp', href: '#devis' },
];

const FAQ_ITEMS = [
  { q: "Puis-je réserver le traiteur seul, sans l'organisation ?", a: "Oui. Notre équipe intervient en prestation culinaire indépendante et s'adapte à votre lieu et à votre programme existant." },
  { q: 'Le menu est-il entièrement personnalisable ?', a: 'Entièrement. Chaque menu est co-créé avec vous : produits choisis ensemble, dressage en accord avec votre décor.' },
  { q: 'Gérez-vous les allergies et régimes particuliers ?', a: 'Végétarien, sans gluten, allergies diverses : nous prenons en compte les besoins de chaque invité dès le premier échange.' },
  { q: 'Y a-t-il une dégustation avant le mariage ?', a: 'Oui, une dégustation privée est incluse dans notre processus pour affiner le menu ensemble.' },
  { q: 'Comment obtenir un devis ?', a: 'Par téléphone ou via le formulaire de contact : quelques informations suffisent pour vous préparer une proposition.' },
];

const CONTACT = { phone: '+33687217118', phoneDisplay: '06 87 21 71 18', email: 'contact@leouiparfait.com' };

const WA_TRAITEUR_HREF = `https://wa.me/33687217118?text=${encodeURIComponent('Bonjour Le Oui Parfait\u00a0! Je viens de visiter votre page traiteur et souhaite en savoir plus sur Le Traiteur Parfait pour mon mariage.')}`;
const WA_CONTACT_HREF = `https://wa.me/33687217118?text=${encodeURIComponent('Bonjour Le Oui Parfait\u00a0! Je souhaite en savoir plus sur votre service traiteur pour mon mariage.')}`;
const WA_DEVIS_HREF = `https://wa.me/33687217118?text=${encodeURIComponent('Bonjour Le Oui Parfait\u00a0! Je souhaite un devis traiteur pour mon mariage.\u00a0:)')}`;

const GEO_ZONES = ['Essonne (91)', 'Linas', 'Ris-Orangis', 'Évry-Courcouronnes', 'Paris', 'Île-de-France'];

/* ------------------------------------------------------------------ */
/* FAQ ITEM                                                             */
/* ------------------------------------------------------------------ */
function FaqItem({ q, a, id }: { q: string; a: string; id: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#88b7b5]/25">
      <button type="button" id={`${id}-btn`} aria-expanded={open} aria-controls={`${id}-panel`}
        onClick={() => setOpen(v => !v)}
        className="flex w-full items-center justify-between gap-6 py-5 text-left focus-visible:outline-none group">
        <span className="font-baskerville text-lg text-[#4B4456] group-hover:text-[#88b7b5] transition-colors">{q}</span>
        <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#88b7b5] text-[#88b7b5] transition-all duration-200 ${open ? 'rotate-45 bg-[#88b7b5] text-white' : ''}`}>
          <Plus className="h-4 w-4" aria-hidden />
        </span>
      </button>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <p className="pb-5 text-sm leading-relaxed text-[#5A5A5A]">{a}</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                 */
/* ------------------------------------------------------------------ */
export function TraiteurShowcase() {
  const [filter, setFilter] = useState<'all' | Category>('all');
  const [activeDishIndex, setActiveDishIndex] = useState<number | null>(null);
  const [selectedDishes, setSelectedDishes] = useState<string[]>([]);
  const [showTraiteurModal, setShowTraiteurModal] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [limitNotice, setLimitNotice] = useState(false);
  const touchX = useRef<number | null>(null);

  const visibleDishes = useMemo(() => (filter === 'all' ? DISHES : DISHES.filter(d => d.cat === filter)), [filter]);
  const currentDish = activeDishIndex !== null ? visibleDishes[activeDishIndex] ?? null : null;
  const selectedDishObjects = useMemo(() => DISHES.filter(d => selectedDishes.includes(d.id)), [selectedDishes]);

  const toggleDish = useCallback((id: string) => {
    const dish = DISHES.find(d => d.id === id);
    const picked = selectedDishes.includes(id);
    const catCount = dish ? selectedDishObjects.filter(d => d.cat === dish.cat).length : 0;
    if (!picked && catCount >= 2) { setLimitNotice(true); return; }
    setSelectedDishes(prev => (picked ? prev.filter(x => x !== id) : [...prev, id]));
  }, [selectedDishes, selectedDishObjects]);
  const prevDish = useCallback(() => setActiveDishIndex(i => (i !== null && i > 0 ? i - 1 : i)), []);
  const nextDish = useCallback(() => setActiveDishIndex(i => (i !== null && i < visibleDishes.length - 1 ? i + 1 : i)), [visibleDishes.length]);

  useEffect(() => {
    if (activeDishIndex === null) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevDish();
      if (e.key === 'ArrowRight') nextDish();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [activeDishIndex, prevDish, nextDish]);

  useEffect(() => {
    if (!limitNotice) return;
    const t = setTimeout(() => setLimitNotice(false), 2800);
    return () => clearTimeout(t);
  }, [limitNotice]);

  const waSelectionHref = useMemo(() => {
    const lines = [
      'Bonjour Le Oui Parfait !', '',
      'Voici ma sélection pour le traiteur :',
      ...selectedDishObjects.map(d => `- ${d.name}`), '',
      'Date / Lieu / Invités : ',
    ];
    return `https://wa.me/33687217118?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [selectedDishObjects]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'FAQPage', mainEntity: FAQ_ITEMS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      {
        '@type': 'FoodEstablishment',
        name: 'Le Traiteur Parfait',
        telephone: CONTACT.phone,
        email: CONTACT.email,
        areaServed: ['Île-de-France', 'Essonne', 'Paris', 'Ris-Orangis', 'Évry-Courcouronnes'],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ============ 1 - HERO - video plein cadre + degrade lateral ============ */}
      <section className="relative min-h-[590px] flex items-center py-16 px-[7%] overflow-hidden bg-[#373042]">
        <video
          src="/traiteur/video-hero.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(55,48,66,.72), rgba(55,48,66,.25) 58%, rgba(55,48,66,.05))' }} />
        <div className="relative max-w-[680px] text-white">
          <h1 className="font-baskerville font-medium text-[clamp(48px,6.2vw,82px)] leading-[0.94] tracking-[-0.025em] mb-6 text-white">
            Le repas<br />dont vos invités<br /><em className="font-normal text-[#88b7b5]">se souviendront.</em>
          </h1>
          <p className="text-white/90 leading-[1.7] text-[15px] mb-7">
            Une cuisine d&apos;exception signée par nos cheffes,<br />pensée pour votre mariage.
          </p>
          <a href="#services"
            className="inline-flex items-center gap-4 min-h-[48px] px-7 rounded-full border border-white/80 text-white text-[12px] font-semibold tracking-[0.1em] transition-all duration-300 hover:bg-white hover:text-[#4B4456]">
            Découvrir notre univers <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
        <a href="#services" aria-label="Défiler vers les prestations"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 h-[34px] w-[34px] rounded-full border border-white/65 grid place-items-center text-white/90">
          <ChevronRight className="h-4 w-4 rotate-90" aria-hidden />
        </a>
      </section>

      {/* ============ 2 - A PROPOS - Design 1 : 3 colonnes filetees ============ */}
      <section id="apropos" className="bg-[#f4f1f7] px-[4.5%] py-[84px] text-[#4B4456]">
        {/* LIGNE 1 : presentation */}
        <div className="grid max-w-[1360px] mx-auto mb-[64px] gap-y-14 lg:grid-cols-[1.35fr_.85fr_1.2fr] lg:items-center">
          <div className="lg:px-8">
            <p className="text-[12px] font-bold tracking-[0.24em] uppercase text-[#88b7b5] mb-2.5">Traiteur de mariage en Île-de-France</p>
            <h2 className="font-baskerville font-medium text-[clamp(28px,2.7vw,42px)] leading-[1.08] mb-3.5">
              Le Oui Parfait vous présente <em>le Traiteur Parfait</em>
            </h2>
            <p className="text-[15.5px] text-[#5A5A5A] leading-[1.7]">
              En plus de son service d&apos;organisation et de coordination de mariage, Le Oui Parfait possède son propre service traiteur, en interne. Une seule interlocutrice met tout à votre disposition pour l&apos;organisation générale de votre mariage : planification, création des menus, cuisine de saison, service en salle et orchestration du jour J. Zéro sous-traitance, une seule signature.
            </p>
          </div>
          <div className="lg:px-8 lg:border-l lg:border-[#d9d2e3] flex flex-col items-center text-center gap-[18px]">
            <div className="relative w-[140px] h-[156px] shrink-0" style={{ boxShadow: '10px 10px 0 #b99fe3' }}>
              <Image src="/equipe/kathy.png" alt="Kathy, fondatrice et organisatrice de mariage Le Oui Parfait" fill sizes="140px" className="object-cover object-top" />
            </div>
            <div>
              <h3 className="font-baskerville font-semibold text-[28px] leading-[1.1]">Kathy</h3>
              <p className="font-baskerville italic text-[16px] text-[#88b7b5] mb-2">Fondatrice &amp; organisatrice de mariage</p>
              <p className="text-[14.5px] text-[#5A5A5A]">La vision qui orchestre chaque réception, de la scénographie à la table.</p>
            </div>
          </div>
          <div className="lg:px-8 lg:border-l lg:border-[#d9d2e3]">
            <h3 className="font-baskerville font-semibold text-[23px] leading-[1.2] mb-2.5">
              L&apos;une des seules wedding planners avec sa propre équipe de cheffes
            </h3>
            <p className="text-[15px] text-[#5A5A5A] leading-[1.7]">
              Notre laboratoire de <strong className="text-[#4B4456] font-bold">Linas, en Essonne (91)</strong>, est le cœur battant du Traiteur Parfait : vos menus y sont créés avec vous, testés en dégustation privée, puis servis dans toute l&apos;<strong className="text-[#4B4456] font-bold">Île-de-France</strong> : Paris, Évry-Courcouronnes, Ris-Orangis et au-delà. Zéro sous-traitance, une seule signature.
            </p>
            <ul className="flex flex-wrap gap-[7px] my-[18px]">
              {GEO_ZONES.map(z => (
                <li key={z} className="bg-white border border-[#88b7b5] px-[11px] py-[2px] text-[13px]">{z}</li>
              ))}
            </ul>
            <a href={WA_DEVIS_HREF} target="_blank" rel="noopener noreferrer"
              className="inline-block bg-[#4B4456] text-white text-[12px] font-bold tracking-[0.18em] uppercase px-7 py-3.5 transition-colors duration-200 hover:bg-[#88b7b5]">
              Demander mon devis
            </a>
          </div>
        </div>

        {/* LIGNE 2 : les cheffes */}
        <header className="max-w-[1360px] mx-auto mb-[34px] border-l-[3px] border-[#88b7b5] pl-[18px]">
          <p className="text-[12px] font-bold tracking-[0.24em] uppercase text-[#88b7b5] mb-2.5">Aux fourneaux, nos cheffes</p>
          <p className="font-baskerville italic text-[24px] leading-[1.3] text-[#4B4456]">
            À la tête de ce laboratoire, deux cheffes de maison imaginent et dressent votre menu :
          </p>
        </header>
        <div className="grid max-w-[1360px] mx-auto gap-[34px] lg:grid-cols-2">
          {[
            {
              name: 'Béatrice',
              role: 'Cheffe de cuisine depuis plus de 20 ans',
              badge: 'Toques Blanches Internationales, 2019',
              image: '/traiteur/portrait-beatrice.png',
              alt: "Béatrice, cheffe de cuisine des Toques Blanches Internationales",
              bio: (
                <>
                  Issue de la haute gastronomie parisienne, elle a dirigé les cuisines du <strong className="text-[#4B4456] font-bold">Pavillon de l&apos;Élysée</strong> et du <strong className="text-[#4B4456] font-bold">restaurant Dior</strong> avant de co-diriger un restaurant étoilé. <strong className="text-[#4B4456] font-bold">Toque Blanche Internationale</strong> depuis 2019, elle signe votre repas de mariage : produits d&apos;exception, sauces maison et dressage haute couture.
                </>
              ),
            },
            {
              name: 'Hata',
              role: 'Cheffe de cuisine, spécialiste des cuisines d\u2019Afrique & du monde',
              badge: 'Signature afro & cuisines du monde',
              image: '/traiteur/portrait-hata.jpg',
              alt: 'Hata, cheffe sp\u00e9cialiste des cuisines d\u2019Afrique et du monde',
              bio: (
                <>
                  Inspirée par la richesse des <strong className="text-[#4B4456] font-bold">cuisines d&apos;Afrique</strong> et ouverte aux influences culinaires internationales, elle imagine des menus qui allient authenticité et créativité. Des épices subtilement dosées aux marinades travaillées avec soin, chaque plat est pensé pour offrir une expérience gustative unique. À travers le <strong className="text-[#4B4456] font-bold">Menu Gourmand du Monde</strong>, elle vous invite à un voyage culinaire où chaque assiette raconte une histoire.
                </>
              ),
            },
          ].map(m => (
            <article key={m.name} className="bg-white p-7 flex flex-col sm:flex-row gap-[30px] h-full">
              <div className="relative w-full sm:w-[38%] h-[340px] sm:h-[320px] shrink-0" style={{ boxShadow: '10px 10px 0 #88b7b5' }}>
                <Image src={m.image} alt={m.alt} fill sizes="(max-width:640px) 100vw, 270px" className="object-cover object-top" />
                {m.name === 'Béatrice' && (
                  <span className="absolute -top-5 -right-5 z-10 grid place-items-center h-[84px] w-[84px] rotate-[8deg]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/logo%20toques%20blanche.png" alt="Les Toques Blanches International Club" className="h-[84px] w-[84px] object-contain drop-shadow-[0_4px_10px_rgba(75,68,86,0.4)]" />
                  </span>
                )}
              </div>
              <div className="self-center">
                <span className="inline-block bg-[#ece6f5] text-[#6b4fa3] text-[11px] font-bold tracking-[0.14em] uppercase px-[9px] py-[3px] mb-2">
                  {m.badge}
                </span>
                <h3 className="font-baskerville font-semibold text-[30px] leading-[1.1]">{m.name}</h3>
                <p className="font-baskerville italic text-[16px] text-[#88b7b5] mb-2">{m.role}</p>
                <p className="text-[14.5px] text-[#5A5A5A] leading-[1.65]">{m.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ============ 3 - PRESTATIONS - pellicule photo (Design 2) ============ */}
      <section id="services" aria-label="Nos prestations" className="scroll-mt-24">
        <div className="prest-view">
          <div className="prest-label">
            <span>Nos</span>
            <strong className="font-baskerville">Prestations</strong>
          </div>
          <div className="prest-scroll">
            <div className="prest-track">
            {[0, 1].map(g => (
              <div key={g} aria-hidden={g === 1 ? true : undefined} className="prest-group">
                {[...SERVICES, ...SERVICES].map((sv, i) => (
                  <a key={`${sv.title}-${i}`} href={sv.href} className="prest-item">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={sv.image} alt="" />
                    {sv.isNew && <i className="prest-new">Nouveau</i>}
                    <b className="font-baskerville">{sv.title}</b>
                    <small>{sv.sub}</small>
                  </a>
                ))}
              </div>
            ))}
            </div>
          </div>
        </div>
        <style>{`
          .prest-view{display:flex;background:#88b7b5;padding:6px 0}
          .prest-label{flex-shrink:0;display:flex;flex-direction:column;justify-content:center;align-self:stretch;padding:0 28px 0 30px;margin-right:14px;border-right:1px solid rgba(255,255,255,.4);color:#fff}
          .prest-label span{font-size:10px;font-weight:700;letter-spacing:.3em;text-transform:uppercase;opacity:.85;margin-bottom:2px}
          .prest-label strong{font-size:26px;font-weight:600;line-height:1.05;font-style:italic}
          .prest-scroll{display:flex;align-items:center;flex:1;min-width:0;overflow:hidden}
          .prest-track{display:flex;width:max-content;animation:prest-run 50s linear infinite}
          .prest-group{display:flex;flex-shrink:0;gap:6px;padding-right:6px}
          .prest-item{position:relative;display:block;width:300px;height:138px;overflow:hidden;color:#fff;text-decoration:none;flex-shrink:0}
          .prest-item img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .6s}
          .prest-item:hover img,.prest-item:focus-visible img{transform:scale(1.08)}
          .prest-item b{position:absolute;inset:auto 0 0 0;padding:34px 14px 10px;background:linear-gradient(transparent,rgba(75,68,86,.8));font-weight:600;font-size:19px;line-height:1.2}
          .prest-item small{position:absolute;inset:0;display:grid;place-content:center;text-align:center;padding:14px;background:linear-gradient(180deg,rgba(136,183,181,.97),rgba(111,163,161,.96));color:#fff;font-size:13px;line-height:1.55;transform:translateY(-101%);transition:transform .55s cubic-bezier(.3,.7,.3,1)}
          .prest-item:hover small,.prest-item:focus-visible small{transform:translateY(0)}
          .prest-item:focus-visible{outline:3px solid #9fd3cf;outline-offset:-3px}
          .prest-new{position:absolute;top:10px;left:10px;z-index:1;background:#b99fe3;font-style:normal;font-size:10px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;padding:6px 9px}
          #services:hover .prest-track,#services:focus-within .prest-track{animation-play-state:paused}
          @keyframes prest-run{to{transform:translateX(-50%)}}
          @media (max-width:640px){.prest-label{padding:0 14px 0 16px;margin-right:8px}.prest-label strong{font-size:19px}}
          @media (prefers-reduced-motion:reduce){.prest-scroll{overflow-x:auto}.prest-track{animation:none}.prest-group[aria-hidden]{display:none}}
        `}</style>
      </section>

      {/* ============ 4 - LA CARTE - selection interactive des plats ============ */}
      <section id="carte" className="bg-[#f4f1f7] px-[4.5%] py-[60px] scroll-mt-24">
        {/* --- Carte interactive --- */}
        <div id="menu" className="scroll-mt-28 max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-[11px] font-bold tracking-[0.25em] text-[#88b7b5] mb-3">LA CARTE</p>
            <h3 className="font-baskerville font-medium text-[clamp(30px,3.5vw,40px)] text-[#4B4456] leading-tight">Composez votre <em className="font-normal">dégustation</em></h3>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8 max-w-6xl mx-auto">
            <div role="tablist" aria-label="Filtrer la carte" className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button key={cat.id} type="button" role="tab" aria-selected={filter === cat.id}
                  onClick={() => { setFilter(cat.id); setActiveDishIndex(null); }}
                  className={`rounded-full px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all ${
                    filter === cat.id
                      ? 'bg-[#88b7b5] text-white'
                      : 'bg-white text-[#4B4456] border border-[#88b7b5]/40 hover:border-[#88b7b5] hover:text-[#88b7b5]'
                  }`}>
                  {cat.label}
                </button>
              ))}
            </div>
            {selectedDishes.length > 0 && (
              <span className="text-sm text-[#88b7b5] font-medium flex items-center gap-1.5">
                <Check className="h-4 w-4" aria-hidden />
                {selectedDishes.length} plat{selectedDishes.length > 1 ? 's' : ''} choisi{selectedDishes.length > 1 ? 's' : ''} · max 2 par catégorie
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {visibleDishes.map((dish, idx) => {
              const picked = selectedDishes.includes(dish.id);
              return (
                <div key={dish.id}
                  className={`group relative overflow-hidden bg-white shadow-[0_5px_20px_rgba(75,68,86,.06)] transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_12px_28px_rgba(75,68,86,.12)] ${picked ? 'ring-2 ring-[#88b7b5]' : ''}`}>
                  <button type="button" onClick={() => setActiveDishIndex(idx)} aria-label={`Voir ${dish.name}`}
                    className="relative block w-full h-[180px] overflow-hidden focus-visible:outline-none">
                    <Image src={dishImg(dish)} alt={dish.name} fill sizes="(max-width:768px) 50vw, 260px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </button>
                  <div className="px-4 py-3.5 flex items-start justify-between gap-2">
                    <button type="button" onClick={() => setActiveDishIndex(idx)} className="text-left min-w-0">
                      <p className="text-[9px] uppercase tracking-[0.18em] text-[#88b7b5] font-bold mb-1">
                        {CAT_LABEL[dish.cat]}{dish.dietary ? ` - ${dish.dietary}` : ''}
                      </p>
                      <h4 className="font-baskerville font-semibold text-[17px] text-[#4B4456] leading-tight">{dish.name}</h4>
                      <p className="text-[11px] text-[#5A5A5A] mt-1.5 line-clamp-2 leading-snug">{dish.desc}</p>
                    </button>
                    <button type="button" onClick={() => toggleDish(dish.id)}
                      aria-label={picked ? `Retirer ${dish.name}` : `Ajouter ${dish.name}`} aria-pressed={picked}
                      className={`mt-0.5 h-8 w-8 shrink-0 rounded-full grid place-items-center transition-all ${
                        picked ? 'bg-[#88b7b5] text-white' : 'border border-[#88b7b5] text-[#88b7b5] hover:bg-[#88b7b5] hover:text-white'
                      }`}>
                      {picked ? <Check className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 5 - COULISSES - notre laboratoire ============ */}
      <section className="bg-white px-[4.5%] py-[60px]">
        <div className="text-center mx-auto mb-10 max-w-2xl">
          <p className="text-[11px] font-bold tracking-[0.25em] text-[#88b7b5] mb-3">DANS LES COULISSES</p>
          <h2 className="font-baskerville font-medium text-[clamp(36px,4vw,48px)] leading-[0.98] text-[#4B4456] mb-3">
            Notre <em className="font-normal">laboratoire</em>
          </h2>
          <p className="text-[15px] text-[#5A5A5A]">Là où chaque menu de mariage prend vie, à Linas</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-[repeat(4,1fr)_1.05fr] gap-4 items-stretch mb-12 max-w-6xl mx-auto">
          {[
            '/traiteur/labo-cuisine.jpg',
            '/traiteur/labo-cheffe.jpg',
            '/traiteur/labo-3.jpg',
            '/Cheffe%20Hata%20en%20pleine%20cr%C3%A9ation%20culinaire.png',
          ].map((src, i) => (
            <div key={i} className="relative h-[160px] lg:h-[190px] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className={`h-full w-full object-cover ${i === 3 ? 'object-[center_25%]' : ''}`} />
            </div>
          ))}
          <div className="col-span-2 lg:col-span-1 h-[160px] lg:h-[190px] bg-[#ece4f0] p-5 flex flex-col justify-center overflow-hidden">
            <h3 className="font-baskerville font-semibold text-[19px] text-[#4B4456] mb-1.5 leading-tight">Le laboratoire de Linas</h3>
            <p className="text-[#5A5A5A] text-[12px] leading-[1.55] mb-2">C&apos;est ici que vos menus sont imaginés, testés et préparés avant le jour J.</p>
            <a href="#brigade" className="inline-block text-[#88b7b5] text-[12px] font-medium border-b border-[#88b7b5]/50 pb-0.5 w-fit hover:text-[#4B4456] transition-colors">
              Rencontrer nos cheffes →
            </a>
          </div>
        </div>
      </section>

      {/* ============ 3 - FEATURE SPLIT - photo 43% / texte 57% + signature ============ */}
      <section className="grid lg:grid-cols-[43%_57%] min-h-[370px] bg-[#ece4f0]">
        <div className="relative min-h-[280px] lg:min-h-[370px]">
          <Image src={img('hero-main')} alt="Création culinaire gastronomique" fill sizes="(max-width:1024px) 100vw, 43vw" className="object-cover" />
        </div>
        <div className="relative flex flex-col justify-center items-start px-7 py-14 sm:px-12 lg:px-[8%] lg:pr-[24%]">
          <p className="text-[11px] font-bold tracking-[0.25em] text-[#88b7b5] mb-4">UNE EXPÉRIENCE À DÉCOUVRIR</p>
          <h2 className="font-baskerville font-medium text-[clamp(36px,4vw,51px)] leading-[0.98] text-[#4B4456] mb-2">
            Une cuisine de mariage<br />signée <em className="font-normal">Le Traiteur Parfait</em>
          </h2>
          <p className="max-w-[540px] text-[#444] text-[15px] leading-[1.8] mt-3 mb-7">
            Chaque mariage a son histoire, son ambiance et ses envies. Découvrez Le Traiteur Parfait, notre signature culinaire, imaginée pour faire de chaque réception un moment d&apos;exception.
          </p>
          <a href="#carte"
            className="inline-flex items-center gap-4 min-h-[48px] px-7 rounded-full bg-[#4B4456] text-white text-[12px] font-semibold tracking-[0.08em] transition-all duration-300 hover:bg-[#88b7b5]">
            Composer mon menu <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
          {/* Signature verticale */}
          <div className="hidden xl:flex absolute right-[6%] top-1/2 -translate-y-1/2 flex-col items-center border-l border-[#88b7b5] pl-6 py-2 text-center text-[#88b7b5]">
            <span className="text-[30px] leading-none mb-2.5" aria-hidden>♥</span>
            <span className="font-baskerville text-[24px] leading-[0.9]">Le Oui<br /><em className="text-[34px]">Parfait</em></span>
            <span className="block text-[8px] tracking-[0.2em] mt-4 font-sans">LE TRAITEUR PARFAIT</span>
          </div>
        </div>
      </section>

      {/* ============ 4 - NOTRE DIFFÉRENCE - bandeau de valeurs ============ */}
      <section id="brigade" className="bg-white px-[4.5%] pt-16 pb-16 scroll-mt-24">
        <div className="text-center mx-auto mb-10 max-w-2xl">
          <p className="text-[11px] font-bold tracking-[0.25em] text-[#88b7b5] mb-3">LA SIGNATURE LE OUI PARFAIT</p>
          <h2 className="font-baskerville font-medium text-[clamp(34px,4vw,44px)] text-[#4B4456] leading-[1.02]">
            Une seule équipe, <em className="font-normal">de l&apos;organisation à l&apos;assiette</em>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-[repeat(3,1fr)_1.05fr] items-center gap-y-6">
          {[
            { icon: Leaf, title: 'Des produits choisis', sub: 'Cuisine de saison', bio: 'Un menu co-créé avec vous et validé lors d\u2019une dégustation privée.' },
            { icon: UtensilsCrossed, title: 'Un dressage soigné', sub: 'Service à l\u2019assiette', bio: 'Chaque assiette dressée à la minute et servie encore chaude à vos invités.' },
            { icon: Users, title: 'Un service en salle maison', sub: 'Équipe interne', bio: 'La même équipe cuisine et sert vos invités, du vin d\u2019honneur au digestif.' },
          ].map((v, i) => (
            <article key={v.title} className={`flex items-center gap-4 px-5 min-h-[130px] ${i < 2 ? 'lg:border-r lg:border-[#88b7b5]/30' : ''} ${i === 0 ? 'lg:pl-0' : ''}`}>
              <div className="w-[60px] h-[60px] shrink-0 rounded-full bg-[#88b7b5]/15 grid place-items-center">
                <v.icon className="h-6 w-6 text-[#88b7b5]" aria-hidden />
              </div>
              <div>
                <h3 className="font-baskerville font-semibold text-[22px] text-[#4B4456] mb-0.5 leading-tight">{v.title}</h3>
                <i className="font-baskerville italic text-[14px] text-[#88b7b5]">{v.sub}</i>
                <p className="text-[#5A5A5A] text-[13px] leading-[1.7] mt-2">{v.bio}</p>
              </div>
            </article>
          ))}
          <div className="self-stretch bg-[#f4f1f7] px-7 py-8 flex flex-col justify-center items-start">
            <span className="font-baskerville text-[34px] leading-[0.6] text-[#88b7b5] mb-4" aria-hidden>&ldquo;</span>
            <p className="font-baskerville italic text-[21px] leading-[1.45] text-[#4B4456] mb-5">
              Ensemble, nous imaginons des réceptions où l&apos;élégance rencontre la gastronomie.
            </p>
            <a href={WA_CONTACT_HREF} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#88b7b5] text-white text-[11px] font-semibold tracking-[0.1em] px-5 py-2.5 transition-colors hover:bg-[#4B4456]">
              Découvrir nos services <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      {/* ============ 7 - PREUVE - video-card | texte | temoignage ============ */}
      <section className="bg-white px-[4.5%] py-[55px]">
        <div className="grid lg:grid-cols-[1.2fr_1fr] items-center gap-8 lg:gap-16 max-w-6xl mx-auto mb-10">
          <div>
            <h2 className="font-baskerville font-medium text-[clamp(32px,3.5vw,42px)] leading-[0.98] text-[#4B4456] mb-3">
              Nos réalisations<br />en images et en <em className="font-normal">vidéo</em>
            </h2>
            <p className="text-[#5A5A5A] text-[14px] leading-relaxed mb-5">L&apos;émotion d&apos;un mariage, la beauté de nos créations.</p>
            <a href={WA_CONTACT_HREF} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-4 min-h-[48px] px-7 rounded-full border border-[#88b7b5] text-[#4B4456] text-[12px] font-semibold tracking-[0.08em] transition-all duration-300 hover:bg-[#88b7b5] hover:text-white">
              Nous contacter <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <blockquote className="border-l border-[#88b7b5]/30 max-lg:border-l-0 max-lg:border-t max-lg:pt-6 px-2 lg:pl-8 text-center">
            <p className="font-baskerville italic text-[20px] leading-[1.45] text-[#4B4456] mb-3">
              &laquo;&nbsp;Nos invités ne parlent encore que du repas : de la première verrine à la pièce montée, tout était beau et délicieux.&nbsp;&raquo;
            </p>
            <div className="flex justify-center gap-1 mb-1.5">
              {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-[#88b7b5] text-[#88b7b5]" aria-hidden />)}
            </div>
            <cite className="not-italic text-[12px] text-[#5A5A5A]">&mdash; Élodie &amp; Karim</cite>
          </blockquote>
        </div>
        {/* Mosaïque vidéos : une grande + quatre */}
        <div className="grid grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-3 lg:gap-4 max-w-6xl mx-auto lg:h-[520px]">
          {[
            '/traiteur/video-13.mp4',
            '/traiteur/video-15.mp4',
            '/traiteur/video-4.mp4',
            '/traiteur/video-14.mp4',
            '/traiteur/video-8.mp4',
          ].map((src, i) => (
            <div key={src} className={`relative overflow-hidden bg-[#ece4f0] h-[200px] lg:h-auto ${i === 0 ? 'col-span-2 row-span-2 h-[260px] lg:h-auto' : ''}`}>
              <video
                src={src}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                onLoadedMetadata={e => { e.currentTarget.playbackRate = 0.8; }}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ============ 8 - FAQ ============ */}
      <section id="faq" className="bg-[#f4f1f7] px-[4.5%] py-[60px] scroll-mt-24">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-12 items-start">
          <div>
            <p className="text-[11px] font-bold tracking-[0.25em] text-[#88b7b5] mb-3">QUESTIONS FRÉQUENTES</p>
            <h2 className="font-baskerville font-medium text-[clamp(34px,4vw,44px)] text-[#4B4456] mb-4 leading-[0.98]">
              Tout ce que vous<br />voulez <em className="font-normal">savoir</em>
            </h2>
            <p className="text-[14px] text-[#5A5A5A] leading-[1.7] mb-6">Une précision sur nos formules ou la dégustation ? Contactez-nous directement.</p>
            <a href={`tel:${CONTACT.phone}`}
              className="inline-flex items-center gap-4 min-h-[48px] px-7 rounded-full bg-[#88b7b5] text-white text-[12px] font-semibold tracking-[0.08em] transition-all duration-300 hover:bg-[#4B4456]">
              <Phone className="h-4 w-4" aria-hidden /><span className="tabular-nums">{CONTACT.phoneDisplay}</span>
            </a>
          </div>
          <div>
            {FAQ_ITEMS.map((f, i) => <FaqItem key={f.q} q={f.q} a={f.a} id={`faq-${i}`} />)}
          </div>
        </div>
      </section>

      <span id="devis" className="scroll-mt-24" aria-hidden />

      {/* ============ 10 - CTA FINAL - photo + overlay + titre italique ============ */}
      <section className="relative min-h-[330px] grid place-items-center text-center text-white px-5 py-16">
        <Image src={img('arche')} alt="" fill sizes="100vw" className="object-cover" aria-hidden />
        <div className="absolute inset-0" style={{ background: 'rgba(55,48,66,.5)' }} />
        <div className="relative text-white">
          <h2 className="font-baskerville italic font-medium text-[clamp(39px,5vw,60px)] leading-[0.95] mb-6 text-white">
            Faisons de votre repas<br />un <em className="font-normal">moment parfait.</em>
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/contact"
              className="inline-flex items-center gap-4 min-h-[48px] px-7 rounded-full border border-white/80 text-white text-[12px] font-semibold tracking-[0.1em] transition-all duration-300 hover:bg-white hover:text-[#4B4456]">
              Nous contacter <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <button type="button"
              onClick={() => setShowTraiteurModal(true)}
              className="inline-flex items-center gap-4 min-h-[48px] px-7 rounded-full bg-[#88b7b5] text-white text-[12px] font-semibold tracking-[0.1em] transition-all duration-300 hover:bg-[#4B4456]">
              Le Traiteur Parfait <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      </section>

      {/* ============ PANIER SELECTION - bouton flottant + tiroir ============ */}
      {selectedDishes.length > 0 && (
        <button type="button" onClick={() => setShowCart(true)}
          className="fixed left-4 bottom-4 lg:bottom-6 z-40 inline-flex items-center gap-3 rounded-full bg-[#4B4456] pl-4 pr-5 py-3 text-white shadow-[0_10px_30px_rgba(75,68,86,.35)] transition-transform duration-200 hover:-translate-y-0.5">
          <ShoppingBag className="h-5 w-5 text-[#9fd3cf]" aria-hidden />
          <span className="text-[12px] font-semibold tracking-[0.08em]">Ma sélection</span>
          <span className="grid h-6 w-6 place-items-center rounded-full bg-[#88b7b5] text-[11px] font-bold tabular-nums">{selectedDishes.length}</span>
        </button>
      )}

      {limitNotice && (
        <div className="fixed left-4 bottom-[76px] lg:bottom-[88px] z-50 max-w-[250px] rounded-xl bg-[#4B4456] px-4 py-3 text-[12px] font-medium leading-snug text-white shadow-xl">
          2 plats maximum par catégorie : retirez-en un pour en choisir un autre.
        </div>
      )}

      {showCart && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Votre sélection">
          <button type="button" aria-label="Fermer le panier" onClick={() => setShowCart(false)}
            className="absolute inset-0 bg-[#373042]/60 backdrop-blur-[2px]" />
          <aside className="cart-drawer absolute right-0 top-0 flex h-full w-full max-w-[400px] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#88b7b5]/25 px-6 py-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#88b7b5]">Votre sélection</p>
                <h3 className="font-baskerville text-[24px] leading-tight text-[#4B4456]">{selectedDishes.length} plat{selectedDishes.length > 1 ? 's' : ''} choisi{selectedDishes.length > 1 ? 's' : ''}</h3>
              </div>
              <button type="button" onClick={() => setShowCart(false)} aria-label="Fermer le panier"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#4B4456]/15 text-[#4B4456] transition-colors hover:bg-[#f4f1f7]">
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
            {selectedDishes.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <ShoppingBag className="h-8 w-8 text-[#88b7b5]" aria-hidden />
                <p className="font-baskerville text-[19px] text-[#4B4456]">Votre sélection est vide</p>
                <p className="text-[13px] text-[#5A5A5A] leading-relaxed">Parcourez la carte et touchez le + de vos plats coup de cœur.</p>
              </div>
            ) : (
              <ul className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
                {selectedDishObjects.map(d => (
                  <li key={d.id} className="flex items-center gap-3 bg-[#f4f1f7] py-2.5 pl-3 pr-2.5">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                      <Image src={dishImg(d)} alt={d.name} fill sizes="48px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[15px] font-semibold text-[#4B4456] truncate">{d.name}</p>
                      <p className="text-[10px] uppercase tracking-[0.15em] text-[#88b7b5]">{CAT_LABEL[d.cat]}</p>
                    </div>
                    <button type="button" onClick={() => toggleDish(d.id)} aria-label={`Retirer ${d.name}`}
                      className="h-8 w-8 grid place-items-center rounded-full border border-[#4B4456]/20 text-[#4B4456]/60 hover:text-[#4B4456] transition-colors">
                      <X className="h-4 w-4" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className="border-t border-[#88b7b5]/25 bg-[#f4f1f7] px-6 py-5">
              <p className="mb-1.5 text-[12px] leading-relaxed text-[#5A5A5A]">
                <strong className="text-[#4B4456]">2 plats maximum par catégorie</strong> (entrées, plats, desserts) : privilégiez vos coups de cœur.
              </p>
              <p className="mb-4 text-[12px] leading-relaxed text-[#5A5A5A]">
                Selon la disponibilité du traiteur, votre menu final sera organisé avec vous lors de la dégustation.
              </p>
              <a href={waSelectionHref} target="_blank" rel="noopener noreferrer"
                className={`flex min-h-[48px] w-full items-center justify-center gap-3 rounded-full text-[12px] font-semibold tracking-[0.08em] transition-colors ${
                  selectedDishes.length === 0 ? 'pointer-events-none bg-[#4B4456]/20 text-white' : 'bg-[#88b7b5] text-white hover:bg-[#4B4456]'
                }`}>
                Envoyer ma sélection sur WhatsApp
              </a>
            </div>
          </aside>
          <style>{`@keyframes cart-in{from{transform:translateX(100%)}to{transform:translateX(0)}}.cart-drawer{animation:cart-in .32s cubic-bezier(.32,.72,.35,1) both}`}</style>
        </div>
      )}

      {/* ============ MODALE TRAITEUR PARFAIT ============ */}
      <Dialog open={showTraiteurModal} onOpenChange={setShowTraiteurModal}>
        <DialogContent
          overlayClassName="bg-[#4B4456]/90"
          closeClassName="right-3 top-3 z-20 rounded-full bg-white/20 p-2 text-white opacity-100 hover:bg-white/30 data-[state=open]:bg-white/20 data-[state=open]:text-white"
          className="max-w-xl overflow-hidden border-0 bg-[#231f20] p-0"
        >
          <DialogTitle className="sr-only">Le Traiteur Parfait</DialogTitle>
          {/* Vidéo de cuisine */}
          <div className="relative h-[200px] sm:h-[260px] overflow-hidden">
            <video src="/traiteur/video-4.mp4" autoPlay loop muted playsInline
              className="absolute inset-0 h-full w-full object-cover opacity-75" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(35,31,32,.1) 20%, rgba(35,31,32,.9))' }} />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <p className="text-[11px] font-bold tracking-[0.25em] text-[#88b7b5] mb-1.5 uppercase">Notre univers culinaire</p>
              <h2 className="font-baskerville font-medium text-[clamp(26px,4vw,36px)] leading-[1.0] text-white">
                Le Traiteur Parfait<br /><em className="font-normal text-[#9fd3cf]">fait peau neuve.</em>
              </h2>
            </div>
          </div>
          {/* Contenu */}
          <div className="px-7 py-7 text-white">
            <p className="text-[15px] leading-[1.75] text-white/80 mb-6">
              Le site du Traiteur Parfait fait actuellement peau neuve : de nouvelles fonctionnalités arrivent bientôt pour vous offrir une expérience encore plus riche. En attendant, notre équipe reste disponible pour échanger sur votre projet et composer votre menu sur mesure.
            </p>
            <p className="text-[13px] text-white/55 mb-4">Souhaitez-vous entrer en contact&nbsp;? Laissez-nous un message sur WhatsApp&nbsp;:</p>
            <a
              href={WA_TRAITEUR_HREF}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setShowTraiteurModal(false)}
              className="inline-flex items-center gap-3 min-h-[48px] px-7 rounded-full bg-[#88b7b5] text-white text-[12px] font-semibold tracking-[0.08em] transition-all duration-300 hover:bg-[#4B4456]"
            >
              <svg viewBox="0 0 32 32" className="h-5 w-5 shrink-0" aria-hidden fill="currentColor">
                <path d="M19.11 17.86c-.28-.14-1.63-.8-1.88-.89-.25-.1-.43-.14-.61.14-.18.28-.7.89-.86 1.07-.16.18-.32.21-.6.07-.28-.14-1.18-.44-2.24-1.4-.83-.74-1.39-1.66-1.55-1.94-.16-.28-.02-.43.12-.57.13-.13.28-.32.43-.48.14-.16.18-.28.28-.46.09-.18.05-.35-.02-.5-.07-.14-.61-1.47-.83-2.01-.22-.53-.44-.46-.61-.46h-.52c-.18 0-.46.07-.7.35-.25.28-.93.91-.93 2.22 0 1.31.95 2.57 1.08 2.75.14.18 1.87 2.85 4.53 4 .63.27 1.13.44 1.52.56.64.2 1.22.17 1.68.1.51-.08 1.63-.66 1.86-1.3.23-.64.23-1.19.16-1.3-.07-.11-.25-.18-.53-.32z"/>
                <path d="M16.02 4C9.39 4 4 9.36 4 15.96c0 2.31.66 4.56 1.92 6.5L4 28l5.73-1.87a12 12 0 0 0 6.29 1.77c6.63 0 12.02-5.36 12.02-11.94C28.04 9.36 22.65 4 16.02 4zm0 21.88c-2.06 0-4.08-.55-5.85-1.6l-.42-.25-3.4 1.11 1.11-3.28-.27-.43a9.87 9.87 0 0 1-1.56-5.28c0-5.46 4.48-9.9 9.99-9.9 5.51 0 9.99 4.44 9.99 9.9 0 5.46-4.48 9.9-9.99 9.9z"/>
              </svg>
              Nous écrire sur WhatsApp
            </a>
          </div>
        </DialogContent>
      </Dialog>

      {/* ============ MODALE PLAT ============ */}
      <Dialog open={activeDishIndex !== null} onOpenChange={o => !o && setActiveDishIndex(null)}>
        <DialogContent
          overlayClassName="bg-[#4B4456]/90"
          closeClassName="right-3 top-3 z-20 rounded-full bg-[#4B4456]/80 p-2 text-white opacity-100 hover:bg-[#4B4456] data-[state=open]:bg-[#4B4456]/80 data-[state=open]:text-white"
          className="max-w-3xl overflow-hidden border-0 bg-white p-0"
        >
          <DialogTitle className="sr-only">{currentDish?.name ?? 'Création'}</DialogTitle>
          {currentDish && (
            <div
              onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
              onTouchEnd={e => {
                if (touchX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                if (Math.abs(dx) > 50) (dx > 0 ? prevDish : nextDish)();
                touchX.current = null;
              }}
            >
              <div className="relative aspect-[4/3] max-h-[65vh] w-full bg-white">
                <Image src={dishImg(currentDish)} alt={currentDish.name} fill sizes="(max-width:768px) 100vw, 768px" className="object-contain" />
                {activeDishIndex! > 0 && (
                  <button type="button" aria-label="Précédent" onClick={prevDish}
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-[#4B4456]/80 p-2 text-white hover:bg-[#4B4456] transition-colors">
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                )}
                {activeDishIndex! < visibleDishes.length - 1 && (
                  <button type="button" aria-label="Suivant" onClick={nextDish}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-[#4B4456]/80 p-2 text-white hover:bg-[#4B4456] transition-colors">
                    <ChevronRight className="h-6 w-6" />
                  </button>
                )}
              </div>
              <div className="flex flex-col gap-4 bg-[#f4f1f7] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#88b7b5] font-bold">
                    {CAT_LABEL[currentDish.cat]} - {activeDishIndex! + 1}/{visibleDishes.length}
                  </p>
                  <h3 className="font-baskerville text-2xl text-[#4B4456]">{currentDish.name}</h3>
                  <p className="text-sm text-[#5A5A5A] mt-0.5">{currentDish.desc}</p>
                </div>
                <button type="button" onClick={() => toggleDish(currentDish.id)}
                  disabled={selectedDishObjects.filter(d => d.cat === currentDish.cat).length >= 2 && !selectedDishes.includes(currentDish.id)}
                  className={`shrink-0 rounded-full px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all ${
                    selectedDishes.includes(currentDish.id)
                      ? 'bg-[#88b7b5] text-white'
                      : selectedDishObjects.filter(d => d.cat === currentDish.cat).length >= 2
                      ? 'border border-[#4B4456]/15 text-[#4B4456]/40 cursor-not-allowed'
                      : 'border border-[#88b7b5] text-[#4B4456] hover:bg-[#88b7b5] hover:text-white'
                  }`}>
                  {selectedDishes.includes(currentDish.id) ? 'Retiré de ma sélection' : selectedDishObjects.filter(d => d.cat === currentDish.cat).length >= 2 ? '2 max par catégorie' : 'Ajouter à ma sélection'}
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
