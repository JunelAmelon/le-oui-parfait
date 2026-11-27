import type { Metadata } from 'next';
import { ArticleLandingPage, ArticleSection } from '@/components/ArticleLanding';

const url = 'https://leouiparfait.com/coordination-jour-j-qui-fait-quoi';

export const metadata: Metadata = {
  title: 'Coordination jour J : qui gère quoi (mariés, témoins, wedding planner)',
  description:
    'Coordination jour J de mariage : la répartition claire des rôles entre mariés, témoins, famille et coordinatrice pour une journée fluide et sans stress.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Coordination jour J : qui gère quoi',
    description: 'Rôles de chacun, erreurs de répartition et bonne organisation du jour J.',
    url,
    type: 'article',
  },
};

export default function CoordinationJourJQuiFaitQuoiPage() {
  return (
    <ArticleLandingPage
      eyebrow="Jour J"
      title="Coordination jour J : qui gère quoi (mariés, témoins, wedding planner)"
      intro={
        "Le jour J, le stress ne vient presque jamais du programme lui-même. Il vient d'une question sans réponse claire : qui gère quoi ? Quand personne ne le sait précisément, tout remonte sur les mariés — ou sur les témoins, qui découvrent qu'ils ont été recrutés sans l'avoir choisi.\n\nUne journée fluide repose sur une répartition limpide : chacun a un rôle, et personne ne porte deux casquettes. Les mariés vivent, les témoins accompagnent, les prestataires exécutent, et un coordinateur pilote.\n\nDans cet article, vous allez voir qui doit faire quoi le jour J, pourquoi la répartition classique « les témoins gèrent » est un piège, et comment organiser des rôles qui protègent tout le monde."
      }
      image="/photographe-mariage-en-action.jpg"
    >
      <ArticleSection title="Pourquoi la répartition des rôles est la clé du jour J ?">
        <p>
          Un mariage mobilise une dizaine de prestataires, un lieu, des horaires précis et des dizaines de micro-décisions
          prises en temps réel : décaler le lancement du dessert, avancer l'ouverture du bal, gérer un retard de
          coiffure, accueillir un livreur.
        </p>
        <p>
          Sans pilote désigné, chaque question cherche un répondant — et le répondant naturel devient le couple.
          C'est comme cela que des mariés finissent leur journée en réunion de crise au lieu de la danser.
        </p>
      </ArticleSection>

      <ArticleSection title="Le rôle des mariés : vivre la journée, pas la gérer">
        <p>
          Le jour J, votre seule mission est d'être présents : profiter de vos proches, vivre la cérémonie, savourer
          le repas, danser. Vous avez passé des mois à construire cette journée — ce n'est pas pour la passer le nez
          dans un planning.
        </p>
        <p>
          Concrètement, les mariés ne devraient gérer aucune logistique : ni accueil des prestataires, ni timing, ni
          imprévus, ni questions techniques. Si l'on vous pose une question opérationnelle le jour J, la bonne réponse
          est : « voyez avec la coordinatrice ».
        </p>
      </ArticleSection>

      <ArticleSection title="Le rôle des témoins : accompagner, pas piloter">
        <p>
          Les témoins ont un rôle précieux : soutenir émotionnellement les mariés, aider aux préparatifs, orchestrer
          quelques surprises, veiller sur la bonne humeur. Ce sont des rôles de proximité, pas de pilotage.
        </p>
        <p>
          Le piège classique consiste à leur confier la coordination : accueil des prestataires, gestion du planning,
          résolution des problèmes. Résultat : vos témoins passent la journée en briefing au lieu de trinquer avec
          vous, et portent une responsabilité pour laquelle ils n'ont ni la vue d'ensemble ni l'expérience.
        </p>
      </ArticleSection>

      <ArticleSection title="Le rôle du coordinateur : le pilote de la journée">
        <p>
          Le coordinateur (ou la coordinatrice) est la personne qui détient la vue d'ensemble que personne d'autre ne
          peut avoir. Sa mission couvre tout ce que les autres ne doivent pas porter :
        </p>
        <ul>
          <li>Accueillir et aiguiller chaque prestataire à son arrivée.</li>
          <li>Tenir le déroulé et ajuster le timing en temps réel.</li>
          <li>Servir d'interlocuteur unique pour toutes les questions opérationnelles.</li>
          <li>Activer les plans B : météo, retard, imprévu matériel.</li>
          <li>Coordonner les temps forts : entrée des mariés, discours, pièce montée, ouverture du bal.</li>
        </ul>
        <p>
          Avec un pilote en place, chacun fait exactement ce pour quoi il est là — y compris vos invités, qui ne sont
          là que pour fêter.
        </p>
      </ArticleSection>

      <ArticleSection title="Les erreurs de répartition les plus fréquentes">
        <ul>
          <li>Confier la coordination « à la famille » : personne ne sait vraiment qui décide, tout le monde s'épuise.</li>
          <li>Compter sur un déroulé oral : sans document partagé, chacun interprète le timing à sa façon.</li>
          <li>Ne pas briefer les prestataires ensemble : le DJ et le traiteur découvrent leurs horaires respectifs sur place.</li>
          <li>Oublier un référent unique : quand cinq personnes peuvent répondre, personne ne répond vraiment.</li>
        </ul>
        <p>
          Toutes ces erreurs ont le même coût : des tensions entre proches et des mariés ramenés à des questions
          logistiques au pire moment.
        </p>
      </ArticleSection>

      <ArticleSection title="FAQ : la répartition des rôles le jour J">
        <h4>Mes témoins peuvent-ils quand même aider ?</h4>
        <p>
          Bien sûr : surprises, animations, aide aux préparatifs, lien avec les invités. Simplement, ils aident — ils
          ne pilotent pas. La nuance change tout dans leur expérience de la journée.
        </p>
        <h4>Qui parle aux prestataires le jour J ?</h4>
        <p>
          Une seule personne : la coordinatrice. C'est elle qui a briefé chacun avant le mariage et qui reste leur
          interlocutrice unique tout au long de la journée.
        </p>
        <h4>Et si un imprévu arrive malgré tout ?</h4>
        <p>
          Il arrive — il en arrive toujours. La différence est qu'il remonte vers la coordinatrice, qui active la
          solution prévue, au lieu de retomber sur vous en pleine soirée.
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi Le Oui Parfait ?" highlight>
        <p>
          Notre coordination du jour J repose sur un principe simple : chacun à sa place, et nous à la nôtre. Déroulé
          partagé, prestataires briefés, plans B préparés, présence continue sur le terrain.
        </p>
        <p>
          Vos témoins restent des témoins, votre famille reste de la famille, et vous restez des mariés. Le reste
          nous regarde.
        </p>
      </ArticleSection>
    </ArticleLandingPage>
  );
}
