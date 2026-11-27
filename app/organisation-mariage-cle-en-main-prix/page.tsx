import type { Metadata } from 'next';
import { ArticleLandingPage, ArticleSection } from '@/components/ArticleLanding';

const url = 'https://leouiparfait.com/organisation-mariage-cle-en-main-prix';

export const metadata: Metadata = {
  title: 'Organisation de mariage clé en main : prix, contenu de la prestation et pour qui',
  description:
    'Organisation de mariage clé en main : ce que comprend la prestation, les prix en Île-de-France, pour qui c’est fait et les erreurs à éviter.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Organisation mariage clé en main : prix et contenu',
    description: 'Contenu de la prestation, prix en Île-de-France et pour qui c’est fait.',
    url,
    type: 'article',
  },
};

export default function OrganisationCleEnMainPrixPage() {
  return (
    <ArticleLandingPage
      eyebrow="Organisation Clé en Main"
      title="Organisation de mariage clé en main : prix, contenu de la prestation et pour qui"
      intro={
        "Vous voulez un mariage élégant, réfléchi, parfaitement orchestré — mais vous ne voulez pas passer vos soirées et vos week-ends pendant douze mois à relancer des prestataires et arbitrer des devis. C'est précisément pour cela qu'existe l'organisation clé en main.\n\nC'est la formule la plus complète : vous gardez les décisions, nous portons l'exécution. Mais c'est aussi la prestation la plus mal comprise — à commencer par son prix.\n\nDans cet article, vous allez voir ce que comprend réellement une organisation clé en main, ce qui détermine son coût en Île-de-France, et pour qui cette formule est vraiment faite."
      }
      image="/wedding%20(1).jpg"
    >
      <ArticleSection title="Qu'est-ce que l'organisation clé en main ?">
        <p>
          L'organisation clé en main (ou organisation complète) est la formule où la wedding planner prend en charge
          la totalité du projet, des premières réflexions jusqu'au dernier moment du jour J : budget, lieu,
          prestataires, planning, scénographie, coordination.
        </p>
        <p>
          Attention à une nuance essentielle : « clé en main » ne veut pas dire « sans vous ». Vous conservez toutes
          les décisions — la différence est que vous décidez sur des options déjà sourcées, chiffrées et préparées,
          au lieu de chercher vous-même dans le vide.
        </p>
      </ArticleSection>

      <ArticleSection title="Que comprend réellement la prestation ?">
        <ul>
          <li><strong>La structuration du projet</strong> : budget piloté, rétroplanning, définition de la vision.</li>
          <li><strong>La recherche et la sélection</strong> : lieu, prestataires, devis comparés et contrats relus.</li>
          <li><strong>Le pilotage de l'organisation</strong> : rendez-vous réguliers, arbitrages, suivi des échéances.</li>
          <li><strong>La scénographie</strong> : fil rouge esthétique, décoration, cohérence de l'ensemble.</li>
          <li><strong>La coordination du jour J</strong> : déroulé, briefs, présence et gestion des imprévus.</li>
        </ul>
        <p>
          En résumé : vous vivez l'expérience de construire votre mariage, sans en porter la charge mentale.
        </p>
      </ArticleSection>

      <ArticleSection title="Combien coûte une organisation clé en main en Île-de-France ?">
        <p>
          En Île-de-France, une organisation complète se situe généralement entre <strong>3 000 € et 6 500 € et plus</strong>,
          selon la complexité du mariage : nombre d'invités, lieu, nombre de prestataires, ambition de la
          scénographie, et temps restant avant la date.
        </p>
        <p>
          Chez Le Oui Parfait, la formule <strong>Signature</strong>, dédiée à l'organisation complète, débute à
          <strong> 3 500 €</strong>. Le montant final dépend du périmètre réel du projet — deux mariages de cent
          invités peuvent demander des charges de travail très différentes.
        </p>
      </ArticleSection>

      <ArticleSection title="Pour qui est faite l'organisation clé en main ?">
        <ul>
          <li>Les couples très pris professionnellement, qui veulent un beau mariage sans y consacrer toutes leurs soirées.</li>
          <li>Ceux qui veulent déléguer la charge mentale : relances, arbitrages, coordination des prestataires.</li>
          <li>Les projets ambitieux ou complexes : grande jauge, plusieurs lieux, scénographie élaborée.</li>
          <li>Ceux qui veulent sécuriser le résultat : éviter les erreurs coûteuses et les décisions prises dans l'urgence.</li>
        </ul>
        <p>
          Si vous avez déjà réservé l'essentiel de vos prestataires, la formule n'est pas adaptée — une organisation
          partielle ou une coordination du jour J répondront mieux à votre situation.
        </p>
      </ArticleSection>

      <ArticleSection title="Les erreurs fréquentes quand on organise seul">
        <ul>
          <li>Réserver les prestataires majeurs trop tard : moins de choix, prix plus hauts.</li>
          <li>Construire un planning incohérent : retards, photos écourtées, soirée décalée.</li>
          <li>Ne pas piloter le budget : options cumulées et dépenses invisibles.</li>
          <li>Prendre les décisions dans l'urgence, quand elles coûtent le plus cher.</li>
        </ul>
        <p>
          La clé en main existe précisément pour évacuer ces risques : chaque décision est prise au bon moment, avec
          les bonnes informations.
        </p>
      </ArticleSection>

      <ArticleSection title="FAQ : organisation clé en main">
        <h4>Est-ce que je garde la main sur les choix ?</h4>
        <p>
          Absolument. Vous validez chaque option — mais sur une sélection déjà qualifiée, chiffrée et cohérente avec
          votre vision. Vous décidez plus vite et mieux, sans chercher pendant des semaines.
        </p>
        <h4>Quand faut-il démarrer ?</h4>
        <p>
          Douze à dix-huit mois avant la date, idéalement. Plus le projet démarre tôt, plus l'organisation est
          sereine et plus le choix de lieux et de prestataires est large.
        </p>
        <h4>La clé en main fait-elle économiser de l'argent ?</h4>
        <p>
          Elle fait surtout gagner du temps et éviter les erreurs coûteuses — réservations tardives, contrats flous,
          budget non piloté. Sur un mariage entier, ces économies compensent souvent une partie de la prestation.
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi Le Oui Parfait ?" highlight>
        <p>
          Notre organisation clé en main vous donne une interlocutrice unique pour tout le projet : budget piloté,
          prestataires sélectionnés et briefés, scénographie construite, coordination complète du jour J. Notre
          équipe traiteur intégrée sécurise en plus le poste le plus lourd de votre mariage.
        </p>
        <p>
          Vous gardez la vision, nous portons l'exécution. C'est exactement ça, la clé en main.
        </p>
      </ArticleSection>
    </ArticleLandingPage>
  );
}
