import type { Metadata } from 'next';
import { ArticleLandingPage, ArticleSection } from '@/components/ArticleLanding';

const url = 'https://leouiparfait.com/mariage-petit-comite-ile-de-france';

export const metadata: Metadata = {
  title: 'Mariage en petit comité en Île-de-France : organisation, budget et erreurs à éviter',
  description:
    'Mariage en petit comité en Île-de-France : pourquoi moins d’invités demande plus de soin, où investir le budget, et les erreurs à éviter pour un résultat élégant.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Mariage en petit comité en Île-de-France',
    description: 'Organisation, budget et erreurs à éviter pour un mariage intime réussi.',
    url,
    type: 'article',
  },
};

export default function MariagePetitComiteIDFPage() {
  return (
    <ArticleLandingPage
      eyebrow="Petit comité"
      title="Mariage en petit comité en Île-de-France : organisation, budget et erreurs à éviter"
      intro={
        "Vingt, trente, quarante invités : le mariage en petit comité séduit de plus en plus de couples en Île-de-France. Plus intime, plus maîtrisé, souvent plus élégant — à condition de comprendre une chose : moins d'invités ne veut pas dire moins d'organisation.\n\nLe petit comité déplace la difficulté, il ne la supprime pas. Ce que vous économisez en volume, vous devez l'investir en qualité d'expérience, en timing et en attention aux détails.\n\nDans cet article, vous allez voir pourquoi ce format demande un soin particulier, où concentrer le budget pour un résultat remarquable, et les erreurs qui rendent un petit mariage plat au lieu d'intense."
      }
      image="/mariage%20moment.jpg"
    >
      <ArticleSection title="Pourquoi le mariage en petit comité séduit autant ?">
        <p>
          Le petit comité offre ce que les grands mariages ne peuvent pas : du temps réel avec chaque invité, une
          ambiance de dîner entre proches, la possibilité de lieux confidentiels et d'une expérience plus haut de
          gamme à budget comparable.
        </p>
        <p>
          C'est aussi un choix cohérent pour les couples qui préfèrent l'intensité à l'ampleur : une table
          exceptionnelle, une cérémonie personnelle, une soirée où tout le monde compte.
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi moins d'invités demande plus de soin ?">
        <p>
          À 150 personnes, l'énergie du groupe porte la journée. À 30, chaque détail se voit : un timing qui traîne,
          une salle trop grande, un service mal réglé se remarquent immédiatement. L'intimité est impitoyable avec
          l'à-peu-près.
        </p>
        <p>
          Le petit comité réussit quand il est conçu comme une expérience, pas comme un grand mariage réduit :
          déroulé resserré, lieux à l'échelle, attention portée à chaque convive.
        </p>
      </ArticleSection>

      <ArticleSection title="Où investir le budget en petit comité ?">
        <p>
          Ce format change la logique budgétaire : vous dépensez moins en quantité, vous pouvez donc investir davantage
          en qualité. Les postes où cela fait vraiment la différence :
        </p>
        <ul>
          <li><strong>La table</strong> : un dîner d'exception, un accord mets et vins, un service impeccable — c'est le cœur de l'expérience en petit comité.</li>
          <li><strong>Le lieu</strong> : une pépite à taille humaine — hôtel particulier, table gastronomique privatisée, domaine confidentiel — plutôt qu'une grande salle à remplir.</li>
          <li><strong>La cérémonie</strong> : plus personnelle, plus longue, avec des rituels pensés pour vous.</li>
          <li><strong>Les détails</strong> : papeterie travaillée, attentions par convive, scénographie soignée.</li>
        </ul>
      </ArticleSection>

      <ArticleSection title="Les erreurs fréquentes en petit comité">
        <ul>
          <li>Un lieu trop grand : trente personnes dans une salle de deux cents, l'ambiance devient froide quoi qu'il arrive.</li>
          <li>Un timing « allégé » : moins de monde ne veut pas dire moins de moments — une journée non structurée laisse des creux mortels.</li>
          <li>Upgrader tout, partout : sans pilotage, le budget « économisé » se disperse en options partout.</li>
          <li>Négliger la coordination : même à 30 invités, quelqu'un doit tenir les fils pendant que vous profitez.</li>
        </ul>
      </ArticleSection>

      <ArticleSection title="FAQ : mariage en petit comité">
        <h4>Un petit mariage coûte-t-il forcément moins cher ?</h4>
        <p>
          En volume, oui — moins de convives, moins de traiteur, moins de mobilier. Mais la plupart des couples
          réinvestissent cette marge en qualité : le total dépend de vos ambitions, pas seulement de votre liste
          d'invités.
        </p>
        <h4>Faut-il quand même une wedding planner pour 30 invités ?</h4>
        <p>
          Les prestataires, le déroulé, la logistique et les imprévus existent à toutes les tailles. La coordination
          du jour J est d'ailleurs souvent la formule idéale en petit comité.
        </p>
        <h4>Quels lieux conviennent à un petit comité en Île-de-France ?</h4>
        <p>
          Restaurants gastronomiques privatisables, maisons d'hôtes, hôtels particuliers, petits domaines : la région
          regorge d'adresses confidentielles qu'une grande salle ne peut pas imiter.
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi Le Oui Parfait ?" highlight>
        <p>
          Nous adorons les petits comités, parce que c'est là que notre travail se voit le plus : lieu à l'échelle,
          expérience construite, déroulé resserré et coordination discrète. Notre équipe traiteur intégrée sait
          aussi composer des tables d'exception pour les petits formats.
        </p>
        <p>
          Moins d'invités, plus d'attention : c'est exactement là que nous faisons la différence.
        </p>
      </ArticleSection>
    </ArticleLandingPage>
  );
}
