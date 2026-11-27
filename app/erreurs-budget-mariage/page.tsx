import type { Metadata } from 'next';
import { ArticleLandingPage, ArticleSection } from '@/components/ArticleLanding';

const url = 'https://leouiparfait.com/erreurs-budget-mariage';

export const metadata: Metadata = {
  title: 'Les 7 erreurs qui font exploser le budget mariage (et comment les éviter)',
  description:
    'Budget mariage : les 7 erreurs qui font déraper les coûts — options, priorités, contrats, logistique — et la méthode pour garder un mariage élégant et maîtrisé.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Les 7 erreurs qui font exploser le budget mariage',
    description: 'Les erreurs fréquentes de budget et la méthode pour les éviter.',
    url,
    type: 'article',
  },
};

export default function ErreursBudgetMariagePage() {
  return (
    <ArticleLandingPage
      eyebrow="Budget Mariage"
      title="Les 7 erreurs qui font exploser le budget mariage (et comment les éviter)"
      intro={
        "Vous pouvez partir avec un budget parfaitement ficelé sur le papier — et le dépasser sans jamais comprendre où est passé l'argent. C'est le scénario le plus fréquent que nous rencontrons : le dépassement ne vient pas d'une grosse décision, mais d'une accumulation de petites dérives.\n\nLa bonne nouvelle, c'est que ces dérives sont presque toujours les mêmes, et qu'elles s'anticipent avec une méthode simple.\n\nDans cet article, vous allez découvrir les sept erreurs qui font exploser les budgets de mariage, comment les repérer avant qu'elles ne vous coûtent, et la méthode pour garder un mariage élégant sous contrôle financier."
      }
      image="/mariage-moment.jpg"
    >
      <ArticleSection title="Pourquoi les budgets de mariage dérapent-ils si souvent ?">
        <p>
          Un budget de mariage n'est pas un achat unique : c'est une quinzaine de contrats, signés sur douze mois,
          auprès de prestataires qui ne connaissent pas vos autres choix. Sans pilotage central, chaque décision semble
          raisonnable prise isolément — et c'est leur somme qui explose.
        </p>
        <p>
          Le dépassement vient rarement d'un excès spectaculaire. Il vient d'options ajoutées « juste pour celui-là »,
          de postes sous-estimés, et de décisions reportées jusqu'au moment où elles coûtent le plus cher.
        </p>
      </ArticleSection>

      <ArticleSection title="Les 7 erreurs qui coûtent le plus cher">
        <ol>
          <li><strong>Ne pas fixer de priorités.</strong> Sans hiérarchie claire, tout devient « indispensable » — et le budget devient la somme de toutes les envies.</li>
          <li><strong>Ajouter des options traiteur au fil de l'eau.</strong> Cocktail enrichi, ateliers, boissons, heures supplémentaires : à 80 ou 100 invités, chaque option se multiplie par le nombre de convives.</li>
          <li><strong>Oublier la logistique.</strong> Transport, installation, location de matériel, ménage, sécurité : ces lignes n'apparaissent sur aucune plaquette et pèsent pourtant.</li>
          <li><strong>Réserver trop tard.</strong> Moins de disponibilité, moins de négociation, des prix plus hauts : la procrastination a un coût direct.</li>
          <li><strong>Multiplier les petits achats déco.</strong> Trente euros par-ci, cinquante par-là : les achats dispersés finissent par constituer un poste entier, sans vision d'ensemble.</li>
          <li><strong>Signer des contrats flous.</strong> Pénalités, frais de déplacement, matériel non inclus, conditions de report : les surprises se lisent dans les clauses.</li>
          <li><strong>Ne prévoir aucune marge.</strong> Un budget sans réserve d'imprévus est un budget garanti de dépasser : prévoyez 5 à 10 %.</li>
        </ol>
      </ArticleSection>

      <ArticleSection title="Sur quels postes les dérives sont-elles les plus violentes ?">
        <h4>Le traiteur</h4>
        <p>
          Premier poste du mariage et le plus sensible au volume : chaque option est multipliée par le nombre
          d'invités. Un atelier cocktail à 8 € par personne, c'est 800 € pour 100 convives — pour un seul « petit
          plus ».
        </p>
        <h4>La décoration</h4>
        <p>
          Le poste le plus difficile à borner, parce qu'il n'a pas de fin naturelle : il y a toujours un objet de
          plus, une fleur de plus, une envie de plus. Sans ligne directrice, il grandit jusqu'à la veille du mariage.
        </p>
        <h4>Le dernier mois</h4>
        <p>
          Les décisions prises dans l'urgence coûtent systématiquement plus cher : prestataires de substitution,
          achats de dernière minute, options activées faute d'anticipation.
        </p>
      </ArticleSection>

      <ArticleSection title="Comment reprendre le contrôle d'un budget qui dérive ?">
        <p>
          La méthode tient en quatre gestes : poser les priorités du couple par écrit, attribuer une enveloppe
          réaliste à chaque poste, suivre chaque dépense engagée au fur et à mesure, et trancher les arbitrages
          dès qu'un poste dérive plutôt qu'en fin de parcours.
        </p>
        <p>
          C'est précisément le travail d'une wedding planner : elle structure le budget, lit les devis et les
          contrats, signale les dérives avant qu'elles ne deviennent des dépassements. Sur ce terrain, son
          accompagnement n'est pas une dépense — c'est une assurance.
        </p>
      </ArticleSection>

      <ArticleSection title="FAQ : budget de mariage">
        <h4>Quelle marge faut-il prévoir pour les imprévus ?</h4>
        <p>
          Entre 5 et 10 % du budget total. Météo capricieuse, invités supplémentaires, ajustements de dernière
          minute : cette réserve est presque toujours utilisée, et jamais regrettée.
        </p>
        <h4>Sur quels postes ne faut-il jamais économiser ?</h4>
        <p>
          La nourriture et la photo : la première est l'expérience de vos invités, la seconde est ce qu'il vous
          restera dans vingt ans. Les économies les plus saines se font sur la déco dispersée et les animations
          superflues.
        </p>
        <h4>Une wedding planner fait-elle vraiment économiser ?</h4>
        <p>
          Pas par magie — par méthode : arbitrages tôt, contrats relus, erreurs évitées, dépenses invisibles
          anticipées. C'est souvent là que son coût se compense.
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi Le Oui Parfait ?" highlight>
        <p>
          Nous pilotons votre budget comme un chef de projet : enveloppes par poste, lecture fine des devis, alertes
          dès qu'une ligne dérive, arbitrages tranchés avec vous — pas pour vous.
        </p>
        <p>
          Résultat : un mariage élégant, un budget tenu, et zéro mauvaise surprise en fin de parcours.
        </p>
      </ArticleSection>
    </ArticleLandingPage>
  );
}
