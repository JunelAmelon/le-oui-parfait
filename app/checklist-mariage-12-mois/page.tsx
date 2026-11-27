import type { Metadata } from 'next';
import { ArticleLandingPage, ArticleSection } from '@/components/ArticleLanding';

const url = 'https://leouiparfait.com/checklist-mariage-12-mois';

export const metadata: Metadata = {
  title: 'Checklist mariage 12 mois : le planning mois par mois pour organiser sans stress',
  description:
    'Checklist mariage sur 12 mois : planning mois par mois, décisions à verrouiller en priorité et erreurs de timing à éviter. Méthode claire pour l’Île-de-France.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Checklist mariage 12 mois : planning mois par mois',
    description: 'Planning mois par mois, priorités et erreurs de timing à éviter.',
    url,
    type: 'article',
  },
};

export default function ChecklistMariage12MoisPage() {
  return (
    <ArticleLandingPage
      eyebrow="Organisation"
      title="Checklist mariage 12 mois : le planning mois par mois pour organiser sans stress"
      intro={
        "Vous venez de fixer la date, ou presque, et la même question revient en boucle : par quoi commencer ? Organiser un mariage sur douze mois est un rythme idéal, à condition de traiter les choses dans le bon ordre.\n\nLe problème n'est jamais la quantité de tâches. C'est l'ordre dans lequel elles sont traitées. Réserver sa robe avant son lieu, choisir ses fleurs avant son traiteur : chaque inversion crée des retours en arrière, du temps perdu et du stress inutile.\n\nDans cet article, vous allez découvrir le planning mois par mois, les décisions à verrouiller en priorité, et les erreurs de timing qui transforment une belle organisation en course contre la montre."
      }
      image="/faire-part.png"
    >
      <ArticleSection title="Pourquoi 12 mois est le bon rythme pour organiser un mariage ?">
        <p>
          Douze mois, c'est la durée la plus confortable pour organiser un mariage en Île-de-France. Les lieux de
          réception les plus demandés affichent complets douze à dix-huit mois à l'avance sur les week-ends de mai à
          septembre. Les meilleurs photographes et traiteurs suivent le même calendrier.
        </p>
        <p>
          Partir de ce calendrier vous permet de réserver chaque prestataire au bon moment, sans précipitation ni
          compromis. Ce n'est pas une obligation : un mariage peut tout à fait s'organiser en six mois. Mais douze mois
          vous donnent le plus de choix et le moins de pression.
        </p>
      </ArticleSection>

      <ArticleSection title="Le planning mois par mois">
        <h4>De M-12 à M-9 : poser les fondations</h4>
        <p>
          C'est la phase qui conditionne tout le reste. Vous définissez le budget global, la vision du mariage, la
          liste d'invités prévisionnelle et vous réservez le lieu de réception. Tant que le lieu n'est pas signé,
          aucune date n'est réellement verrouillée.
        </p>
        <h4>De M-9 à M-6 : sécuriser les prestataires majeurs</h4>
        <p>
          Traiteur, photographe, vidéaste, DJ ou musiciens, officiant de cérémonie : ce sont les professionnels qui se
          réservent le plus tôt. Chacun conditionne l'expérience de la journée, c'est donc ici que l'essentiel du
          budget se joue.
        </p>
        <h4>De M-6 à M-3 : construire l'expérience</h4>
        <p>
          Décoration et scénographie, tenues des mariés et du cortège, envoi des faire-part, réflexion sur le plan de
          table. C'est aussi le moment de choisir les animations, la fleuriste, la pièce montée et les détails qui
          font la signature de votre journée.
        </p>
        <h4>De M-3 au jour J : orchestrer</h4>
        <p>
          Déroulé minute par minute, brief de chaque prestataire, logistique d'installation, plan B météo,
          confirmations des horaires. C'est la phase où tout se relie : et c'est exactement celle où la coordination
          devient indispensable.
        </p>
      </ArticleSection>

      <ArticleSection title="Quelles décisions verrouiller en priorité ?">
        <p>
          Toutes les tâches ne se valent pas. Quatre décisions structurent tout le projet et doivent être tranchées en
          premier :
        </p>
        <ul>
          <li><strong>Le budget</strong> : il détermine ce qui est possible sur chaque poste.</li>
          <li><strong>Le nombre d'invités</strong> : il filtre immédiatement les lieux possibles.</li>
          <li><strong>Le lieu de réception</strong> : il fixe la date, le style et la logistique.</li>
          <li><strong>Le traiteur</strong> : premier poste de dépense et clé de l'expérience invité.</li>
        </ul>
        <p>
          Tant que ces quatre points sont flous, chaque décision prise ailleurs peut être remise en cause. Une fois
          verrouillés, tout le reste s'aligne naturellement.
        </p>
      </ArticleSection>

      <ArticleSection title="Les erreurs de timing les plus fréquentes">
        <p>
          La plupart des organisations qui dérapent ne souffrent pas d'un manque de volonté, mais de mauvaises
          priorités. Les erreurs qui reviennent le plus souvent :
        </p>
        <ul>
          <li>Commencer par la décoration et les détails avant d'avoir sécurisé lieu et traiteur.</li>
          <li>Repousser les rendez-vous prestataires « parce qu'il reste du temps ».</li>
          <li>Sous-estimer le dernier mois, qui concentre confirmations, plan de table et logistique.</li>
          <li>Ne pas prévoir de déroulé écrit partagé avec tous les prestataires.</li>
          <li>Oublier les temps tampons entre les étapes : préparatifs, cérémonie, photos, repas.</li>
        </ul>
        <p>
          Chacune de ces erreurs se paie en stress dans les dernières semaines, précisément au moment où vous
          devriez souffler.
        </p>
      </ArticleSection>

      <ArticleSection title="Ce que les couples sous-estiment">
        <p>
          Une checklist donne la structure, mais pas le pilotage. Ce qui fatigue vraiment, c'est la charge mentale :
          les relances, les arbitrages, les doutes sur chaque choix, et la coordination entre une dizaine de
          prestataires qui ne se parlent jamais entre eux.
        </p>
        <p>
          C'est la raison pour laquelle de plus en plus de couples s'appuient sur une wedding planner, même avec une
          checklist en main : elle transforme la liste en roadmap vivante, avec des points de contrôle et quelqu'un
          pour trancher quand le calendrier se resserre.
        </p>
      </ArticleSection>

      <ArticleSection title="FAQ : vos questions sur l'organisation sur 12 mois">
        <h4>Peut-on organiser un mariage en moins de 12 mois ?</h4>
        <p>
          Oui. Six à neuf mois suffisent si vous êtes disponible et réactif sur les décisions. La marge de choix sur
          les lieux et les prestataires sera simplement plus réduite.
        </p>
        <h4>Par quoi commencer concrètement ?</h4>
        <p>
          Budget, nombre d'invités, lieu. Ces trois décisions, dans cet ordre, conditionnent toutes les autres.
        </p>
        <h4>Quand faut-il réserver son traiteur ?</h4>
        <p>
          Entre neuf et six mois avant la date, dès que le lieu est signé. En Île-de-France, les bons traiteurs
          affichent vite complet sur la haute saison.
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi Le Oui Parfait ?" highlight>
        <p>
          Nous accompagnons les couples en Île-de-France avec une méthode claire : un rétroplanning personnalisé, des
          points de contrôle réguliers, et une coordination qui sécurise chaque étape jusqu'au jour J.
        </p>
        <p>
          Que vous débutiez à M-12 ou que vous repreniez une organisation déjà commencée, nous adaptons le planning à
          votre situation réelle. La checklist existe ; nous vous aidons à la vivre sans surcharge mentale.
        </p>
      </ArticleSection>
    </ArticleLandingPage>
  );
}
