import type { Metadata } from 'next';
import { ArticleLandingPage, ArticleSection } from '@/components/ArticleLanding';

const url = 'https://leouiparfait.com/devis-wedding-planner-contenu';

export const metadata: Metadata = {
  title: 'Devis wedding planner : que doit contenir une offre sérieuse ?',
  description:
    'Devis wedding planner : les éléments qu’une offre sérieuse doit préciser (périmètre, rendez-vous, coordination, présence, limites) et comment comparer deux devis.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Devis wedding planner : le contenu à vérifier',
    description: 'Les points indispensables d’un devis sérieux et la méthode pour comparer.',
    url,
    type: 'article',
  },
};

export default function DevisWeddingPlannerContenuPage() {
  return (
    <ArticleLandingPage
      eyebrow="Devis"
      title="Devis wedding planner : que doit contenir une offre sérieuse ?"
      intro={
        "Beaucoup de devis de wedding planner semblent corrects au premier regard : un intitulé élégant, un montant, une signature. C'est souvent seulement après coup que l'on découvre ce qui n'était pas inclus — un rendez-vous de moins, une présence plus courte, une préparation du jour J absente.\n\nUn devis n'est pas qu'un prix. C'est un contrat de confiance qui doit décrire précisément ce que vous achetez : la méthode, les échanges, la présence, et aussi les limites de la mission.\n\nDans cet article, vous allez voir les éléments qu'une offre sérieuse doit contenir, les signaux d'alerte des devis flous, et la méthode pour comparer deux propositions sur des bases réellement comparables."
      }
      image="/alliance.jpg"
    >
      <ArticleSection title="Pourquoi un devis doit être lu comme un contrat ?">
        <p>
          Une prestation de wedding planner n'est pas un produit standard : c'est un accompagnement sur plusieurs mois,
          avec beaucoup de moments invisibles — préparation, relances, réflexion, coordination. Si le devis ne les
          décrit pas, vous ne savez pas ce que vous payez.
        </p>
        <p>
          Le prix affiché ne dit jamais, à lui seul, si l'offre est chère ou juste. Seul le périmètre écrit permet de
          le savoir.
        </p>
      </ArticleSection>

      <ArticleSection title="Que doit contenir un devis sérieux ?">
        <p>
          Une offre professionnelle précise au minimum ces éléments :
        </p>
        <ul>
          <li><strong>Le périmètre exact</strong> : organisation complète, partielle ou coordination du jour J — et ce que cela recouvre.</li>
          <li><strong>Le nombre et la nature des rendez-vous</strong> : découverte, suivi, repérage, répétition.</li>
          <li><strong>Le rétroplanning</strong> : sa construction, sa mise à jour, son pilotage.</li>
          <li><strong>La gestion des prestataires</strong> : recherche, recommandation, lecture des contrats, briefs.</li>
          <li><strong>La présence le jour J</strong> : horaires exacts, taille de l'équipe, amplitude couverte.</li>
          <li><strong>Les limites</strong> : ce qui n'est pas inclus, les options possibles et leur tarif.</li>
          <li><strong>Les modalités</strong> : échéancier, conditions d'annulation et de report.</li>
        </ul>
        <p>
          Si l'un de ces points est absent ou resté vague (« coordination incluse » sans précision), demandez la
          précision par écrit avant de signer.
        </p>
      </ArticleSection>

      <ArticleSection title="Les signaux d'alerte d'une offre floue">
        <ul>
          <li>Une « coordination » qui ne prévoit aucune reprise du dossier avant le jour J : vous resterez seul sur la préparation.</li>
          <li>Une présence du jour J sans amplitude précise : une arrivée à 17 h n'a rien à voir avec une journée complète.</li>
          <li>Aucune mention des plans B ou des échanges avec vos prestataires.</li>
          <li>Un prix très bas sans détail : il annonce presque toujours un périmètre très mince.</li>
          <li>Des exclusions importantes noyées dans les conditions générales.</li>
        </ul>
      </ArticleSection>

      <ArticleSection title="Comment comparer deux devis de wedding planner ?">
        <p>
          On ne compare pas deux prix, on compare deux périmètres. Mettez chaque proposition en regard, ligne par
          ligne : nombre de rendez-vous, durée de présence le jour J, gestion des prestataires, préparation en amont.
        </p>
        <p>
          Une prestation affichée à 1 500 € peut coûter moins cher qu'une à 3 000 € tout en incluant deux fois moins
          de travail. Le bon réflexe : lister ce qui est inclus dans chacun, poser les questions sur ce qui ne l'est
          pas, puis comparer. Le devis le plus rassurant est celui qui décrit le mieux votre journée.
        </p>
      </ArticleSection>

      <ArticleSection title="FAQ : lire un devis de wedding planner">
        <h4>Faut-il demander plusieurs devis ?</h4>
        <p>
          Deux ou trois, oui — à condition de comparer le contenu, pas seulement le montant final. C'est aussi
          l'occasion de sentir la qualité du premier échange : c'est votre future interlocutrice.
        </p>
        <h4>Qu'est-ce qui justifie une différence de prix ?</h4>
        <p>
          Le temps : temps de préparation, temps de présence, taille de l'équipe. Un devis plus cher doit pouvoir
          expliquer où va ce temps — si ce n'est pas le cas, interrogez.
        </p>
        <h4>Peut-on ajuster un devis à ses besoins ?</h4>
        <p>
          Oui, et c'est même souhaitable. Une offre modulable qui s'adapte à l'état d'avancement de votre projet est
          généralement meilleure qu'une formule rigide qui vous fait payer des prestations dont vous n'avez pas
          besoin.
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi Le Oui Parfait ?" highlight>
        <p>
          Nos devis décrivent précisément ce que vous achetez : périmètre, rendez-vous, rétroplanning, échanges
          prestataires, présence le jour J et limites de la mission. Vous savez exactement ce qui est inclus — et ce
          que vous gagnez : du temps, de la sérénité et une organisation cohérente.
        </p>
        <p>
          Pas de surprises après signature : la clarté est notre première prestation.
        </p>
      </ArticleSection>
    </ArticleLandingPage>
  );
}
