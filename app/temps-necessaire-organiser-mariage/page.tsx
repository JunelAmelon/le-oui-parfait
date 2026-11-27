import type { Metadata } from 'next';
import { ArticleLandingPage, ArticleSection } from '@/components/ArticleLanding';

const url = 'https://leouiparfait.com/temps-necessaire-organiser-mariage';

export const metadata: Metadata = {
  title: 'Combien de temps faut-il pour organiser un mariage ? (réponse réaliste)',
  description:
    'Combien de temps pour organiser un mariage : la réponse réaliste selon la date, le budget et le niveau de délégation — et comment éviter les retards et la charge mentale.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Combien de temps pour organiser un mariage',
    description: 'La réponse réaliste selon votre situation et les erreurs de timing à éviter.',
    url,
    type: 'article',
  },
};

export default function TempsNecessaireOrganiserMariagePage() {
  return (
    <ArticleLandingPage
      eyebrow="Organisation"
      title="Combien de temps faut-il pour organiser un mariage ? (réponse réaliste)"
      intro={
        "« Est-ce qu'on a le temps ? » Si vous vous posez la question, c'est souvent que vous sentez déjà la charge mentale arriver. La réponse honnête : cela dépend de trois facteurs — votre date, votre budget, et le niveau de délégation que vous acceptez.\n\nOrganiser un mariage ne demande pas seulement des mois : il demande des décisions régulières, prises dans le bon ordre, et un pilotage qui ne s'arrête jamais vraiment jusqu'au jour J.\n\nDans cet article, vous allez voir le temps réellement nécessaire selon les situations, ce qui rallonge ou accélère l'organisation, et comment avancer efficacement même quand le calendrier est serré."
      }
      image="/save-the-date.png"
    >
      <ArticleSection title="Combien de temps faut-il, concrètement ?">
        <p>
          En moyenne, un mariage s'organise sur <strong>douze à dix-huit mois</strong> en Île-de-France. Ce n'est pas
          que les tâches soient interminables : c'est que les meilleurs lieux et prestataires se réservent très en
          avance, et que chaque décision en débloque d'autres.
        </p>
        <p>
          Un mariage peut aussi s'organiser en six mois, voire moins — mais le prix à payer est une disponibilité
          réelle du couple et des arbitrages sur le choix des prestataires. Le temps ne se mesure pas seulement en
          mois : il se mesure en heures disponibles par semaine.
        </p>
      </ArticleSection>

      <ArticleSection title="Quels sont les trois facteurs qui déterminent le temps ?">
        <h4>La date et la saison</h4>
        <p>
          Un samedi de juin se réserve un an et demi à l'avance ; un vendredi de novembre, beaucoup moins. La date
          conditionne immédiatement la marge de choix que vous aurez.
        </p>
        <h4>Le budget et sa complexité</h4>
        <p>
          Plus les contrats sont nombreux et les montants sensibles, plus la comparaison, la négociation et la
          lecture fine prennent du temps — ou demandent de l'expertise pour aller vite sans se tromper.
        </p>
        <h4>Le niveau de délégation</h4>
        <p>
          C'est la variable la plus puissante : avec une wedding planner, les recherches, les devis et les relances
          sont portés pour vous. Le même projet avance deux à trois fois plus vite, parce que les décisions se
          prennent sur des options déjà qualifiées.
        </p>
      </ArticleSection>

      <ArticleSection title="Ce qui fait perdre du temps (et comment l'éviter)">
        <ul>
          <li>Décaler une décision : chaque semaine d'hésitation, c'est un prestataire potentiellement perdu.</li>
          <li>Chercher « au feeling » sans critères : vous visitez dix lieux au lieu de trois, sans mieux décider.</li>
          <li>Refaire deux fois : une vision non définie au départ fait revisiter chaque choix.</li>
          <li>Sous-estimer le dernier mois : confirmations, plan de table, logistique et détails se concentrent là.</li>
        </ul>
        <p>
          Le temps perdu ne se perd jamais sur les grandes décisions — il se perd dans les micro-retards cumulés et
          les retours en arrière.
        </p>
      </ArticleSection>

      <ArticleSection title="Peut-on organiser un mariage en quelques mois ?">
        <p>
          Oui, à trois conditions : accepter une marge de choix réduite sur les lieux et prestataires les plus
          demandés, être disponible pour trancher vite, et prioriser sans concession — lieu, traiteur, photo, puis
          le reste.
        </p>
        <p>
          C'est d'ailleurs un des cas où l'accompagnement professionnel change tout : une wedding planner sait quels
          prestataires sont disponibles, comment aller droit au but, et comment compresser le calendrier sans
          casser la qualité.
        </p>
      </ArticleSection>

      <ArticleSection title="FAQ : le temps d'organisation">
        <h4>On se marie dans 8 mois : est-ce trop tard ?</h4>
        <p>
          Non, pas si vous avancez vite sur les trois priorités : lieu, traiteur, photographe. Le reste suit. C'est
          justement le moment où un accompagnement fait gagner des semaines.
        </p>
        <h4>Combien d'heures par semaine faut-il y consacrer ?</h4>
        <p>
          En solo, comptez cinq à dix heures hebdomadaires sur les pics d'organisation — recherches, devis, visites,
          arbitrages. Avec une wedding planner, vous ne retenez que les décisions : le temps se mesure en rendez-vous,
          plus en soirées.
        </p>
        <h4>Quand commencer à chercher sa wedding planner ?</h4>
        <p>
          Le plus tôt possible : plus elle arrive tôt, plus elle vous évite les erreurs de départ — lieu mal choisi,
          budget mal réparti, calendrier comprimé.
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi Le Oui Parfait ?" highlight>
        <p>
          Nous vous faisons avancer par étapes, avec un rétroplanning adapté à votre date réelle — que vous soyez à
          dix-huit mois ou à quelques mois du jour J. Priorités verrouillées, prestataires sourcés, décisions
          préparées : vous allez droit au but.
        </p>
        <p>
          Le temps gagné n'est pas le seul gain : c'est la sérénité d'un calendrier tenu, sans charge mentale.
        </p>
      </ArticleSection>
    </ArticleLandingPage>
  );
}
