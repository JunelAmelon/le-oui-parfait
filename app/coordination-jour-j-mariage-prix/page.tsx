import type { Metadata } from 'next';
import { ArticleLandingPage, ArticleSection } from '@/components/ArticleLanding';

const url = 'https://leouiparfait.com/coordination-jour-j-mariage-prix';

export const metadata: Metadata = {
  title: 'Coordination jour J : prix, contenu de la prestation et ce que vous risquez sans',
  description:
    'Coordination jour J de mariage : ce qui est inclus, les prix en Île-de-France, et ce que vous risquez à gérer seul. Vérifier votre date.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Coordination jour J : prix et contenu de la prestation',
    description: 'Contenu de la prestation, prix en Île-de-France et risques sans coordination.',
    url,
    type: 'article',
  },
};

export default function CoordinationJourJPrixPage() {
  return (
    <ArticleLandingPage
      eyebrow="Coordination Jour J"
      title="Coordination jour J : prix, contenu de la prestation et ce que vous risquez sans"
      intro={
        "Vous avez réservé votre lieu, choisi vos prestataires, construit votre décoration. Tout est prêt, ou presque. Reste une question que beaucoup de couples se posent trop tard : qui pilote tout ça le jour J ?\n\nLa coordination du jour J répond exactement à ce besoin : reprendre votre organisation, la vérifier, la fluidifier, et la faire vivre pendant que vous profitez de votre mariage.\n\nDans cet article, vous allez comprendre ce que comprend réellement cette prestation, combien elle coûte en Île-de-France, et ce que vous risquez concrètement sans elle."
      }
      image="/moment-mariage%20(4).jpg"
    >
      <ArticleSection title="Qu'est-ce que la coordination du jour J ?">
        <p>
          La coordination du jour J est une prestation pensée pour les couples qui ont organisé leur mariage
          eux-mêmes, mais qui ne veulent pas le gérer le jour venu. Votre mariage est déjà construit : la
          coordination le sécurise et le fait fonctionner.
        </p>
        <p>
          Contrairement à une idée reçue, ce n'est pas seulement « être présent le jour J ». La qualité de la
          journée se joue dans les semaines qui précèdent : reprise du dossier, vérification du déroulé, contact de
          chaque prestataire, repérage des lieux, préparation des plans B.
        </p>
      </ArticleSection>

      <ArticleSection title="Que comprend réellement la prestation ?">
        <p>
          Une coordination sérieuse couvre toujours deux temps : la préparation et le pilotage du jour J.
        </p>
        <h4>Avant le mariage</h4>
        <ul>
          <li>Reprise complète de votre organisation et de vos contrats prestataires.</li>
          <li>Construction du déroulé minute par minute, partagé avec tous les intervenants.</li>
          <li>Contact et brief de chaque prestataire pour aligner les horaires et les besoins.</li>
          <li>Repérage du lieu et anticipation de la logistique : accès, installation, plans B.</li>
        </ul>
        <h4>Le jour J</h4>
        <ul>
          <li>Présence sur site pendant toute l'amplitude de la journée.</li>
          <li>Accueil et aiguillage des prestataires, gestion des installations.</li>
          <li>Tenue du timing : cérémonie, photos, repas, soirée.</li>
          <li>Gestion des imprévus sans que vous soyez sollicités.</li>
        </ul>
      </ArticleSection>

      <ArticleSection title="Combien coûte une coordination du jour J en Île-de-France ?">
        <p>
          En Île-de-France, une coordination du jour J se situe généralement entre <strong>800 € et 2 000 €</strong>.
          Le prix dépend principalement du niveau de préparation inclus (nombre de rendez-vous, profondeur de la
          reprise du dossier), de l'amplitude horaire le jour J, de la taille de l'équipe déployée et de la
          complexité du lieu.
        </p>
        <p>
          Chez Le Oui Parfait, la formule <strong>Harmonie</strong>, dédiée à la coordination du jour J, débute à
          <strong> 1 190 €</strong>. Comme pour tout devis de ce type, ce qui compte n'est pas le montant seul, mais
          le périmètre réel de la prestation.
        </p>
      </ArticleSection>

      <ArticleSection title="Ce que vous risquez sans coordination">
        <p>
          Sans pilote, la journée retombe mécaniquement sur quelqu'un : vous, vos témoins ou votre famille. Les
          conséquences sont presque toujours les mêmes :
        </p>
        <ul>
          <li>Des retards en chaîne : coiffure, photos, cérémonie, repas.</li>
          <li>Des prestataires qui sollicitent les mariés ou leurs proches toute la journée.</li>
          <li>Des imprévus sans plan B : météo, matériel, timing, accès.</li>
          <li>Des témoins transformés en organisateurs, qui ne profitent pas de la journée.</li>
          <li>Et surtout, des mariés qui gèrent au lieu de vivre l'un des plus beaux jours de leur vie.</li>
        </ul>
      </ArticleSection>

      <ArticleSection title="Pour qui est faite la coordination du jour J ?">
        <p>
          Elle s'adresse à vous si vous avez déjà réservé vos prestataires et structuré votre mariage, mais que vous
          refusez de passer le jour J à gérer la logistique. C'est aussi la bonne solution si vos proches ne doivent
          pas endosser ce rôle, ou si votre journée enchaîne plusieurs lieux et plusieurs temps forts.
        </p>
        <p>
          Si en revanche votre organisation n'est pas encore avancée, une organisation partielle ou complète sera
          plus adaptée : la coordination du jour J reprend un projet, elle ne le construit pas.
        </p>
      </ArticleSection>

      <ArticleSection title="FAQ : coordination du jour J">
        <h4>À quel moment réserver la coordination ?</h4>
        <p>
          Idéalement deux à quatre mois avant la date : assez tôt pour reprendre le dossier sereinement, assez tard
          pour que vos choix soient arrêtés.
        </p>
        <h4>La coordinatrice remplace-t-elle les prestataires ?</h4>
        <p>
          Non. Elle ne fait pas leur travail : elle s'assure que chacun fait le sien, au bon moment, au bon endroit,
          avec les bonnes informations.
        </p>
        <h4>Un témoin ne peut-il pas s'en charger ?</h4>
        <p>
          Un témoin ne peut pas à la fois vivre la journée et la piloter. La coordination exige une vue d'ensemble,
          de l'expérience terrain et une neutralité que vos proches n'ont pas — et ne devraient pas avoir à porter.
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi Le Oui Parfait ?" highlight>
        <p>
          La coordination du jour J est au cœur de notre métier : reprise méthodique de votre dossier, déroulé
          partagé avec chaque prestataire, présence discrète mais constante pendant toute la journée.
        </p>
        <p>
          Vous avez construit un beau mariage. Notre rôle est simple : que vous puissiez le vivre pleinement, pendant
          que nous le faisons fonctionner.
        </p>
      </ArticleSection>
    </ArticleLandingPage>
  );
}
