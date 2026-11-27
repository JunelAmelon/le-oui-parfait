import type { Metadata } from 'next';
import { ArticleLandingPage, ArticleSection } from '@/components/ArticleLanding';

const url = 'https://leouiparfait.com/choisir-lieu-mariage-ile-de-france';

export const metadata: Metadata = {
  title: 'Comment choisir un lieu de mariage en Île-de-France (sans se tromper)',
  description:
    'Choisir un lieu de mariage en Île-de-France : critères essentiels, questions à poser en visite, pièges cachés et méthode pour sécuriser la réservation.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Choisir un lieu de mariage en Île-de-France',
    description: 'Critères, questions en visite, pièges cachés et méthode de réservation.',
    url,
    type: 'article',
  },
};

export default function ChoisirLieuIDFPage() {
  return (
    <ArticleLandingPage
      eyebrow="Lieu de réception"
      title="Comment choisir un lieu de mariage en Île-de-France (sans se tromper)"
      intro={
        "Le lieu de réception est la décision la plus structurante de votre mariage. Il fixe la date, le style, la capacité, une grande partie du budget, et même la logistique de vos prestataires. Bien choisi, il simplifie tout. Mal choisi, il complique tout.\n\nEn Île-de-France, l'offre est immense : domaines, châteaux, hôtels particuliers, péniches, fermes rénovées. C'est précisément ce qui rend le choix difficile — et ce qui rend les erreurs fréquentes.\n\nDans cet article, vous allez voir les critères à valider avant de visiter, les questions à poser sur place, les pièges qui ne se lisent pas sur la plaquette, et comment sécuriser votre réservation."
      }
      image="/location-de-salle-de-mariage.jpg.jpeg"
    >
      <ArticleSection title="Pourquoi le lieu conditionne tout le reste du mariage ?">
        <p>
          Avant même de parler décoration ou menu, le lieu décide de trois choses : combien d'invités vous pouvez
          accueillir, quel style de journée est possible, et combien de flexibilité vous aurez sur les horaires et les
          prestataires.
        </p>
        <p>
          C'est aussi le premier gros chèque que vous signerez, et souvent le moins réversible. Choisir son lieu à la
          légère revient à construire tout le projet sur des fondations mal mesurées.
        </p>
      </ArticleSection>

      <ArticleSection title="Quels critères valider avant même de visiter ?">
        <ul>
          <li><strong>La capacité réelle</strong> : en configuration dîner assis, pas en capacité théorique.</li>
          <li><strong>L'emplacement</strong> : temps de trajet depuis la mairie ou la cérémonie, accès pour vos invités.</li>
          <li><strong>Le plan B</strong> : en cas de pluie, existe-t-il un espace couvert de qualité équivalente ?</li>
          <li><strong>Les contraintes horaires</strong> : heure de fin, restrictions musique, installation possible la veille.</li>
          <li><strong>Les prestataires imposés</strong> : traiteur, boissons, matériel — cela verrouille votre budget.</li>
        </ul>
        <p>
          Ces cinq points filtrent l'essentiel des mauvaises surprises avant de vous déplacer.
        </p>
      </ArticleSection>

      <ArticleSection title="Quelles questions poser pendant la visite ?">
        <p>
          Une visite réussie ne consiste pas à admirer les lieux, mais à vérifier ce que la plaquette ne dit pas :
        </p>
        <ul>
          <li>À quelle heure la salle doit-elle être libérée, et que se passe-t-il en cas de dépassement ?</li>
          <li>Y a-t-il un traiteur ou du matériel imposé ? À quelles conditions ?</li>
          <li>Où se déroulerait la cérémonie laïque, et que devient le plan extérieur en cas de pluie ?</li>
          <li>Combien de places de parking, et quelles options d'hébergement à proximité ?</li>
          <li>Quels espaces sont réellement inclus dans la location : cuisines, vestiaires, espace prestataires ?</li>
        </ul>
      </ArticleSection>

      <ArticleSection title="Les pièges cachés les plus fréquents">
        <ul>
          <li><strong>Le plan B pluie inexistant</strong> : magnifique en extérieur, insolvable par mauvais temps.</li>
          <li><strong>Les heures de fin strictes</strong> : musique coupée à 2 h du matin, ménage facturé au-delà.</li>
          <li><strong>Le traiteur imposé</strong> : un coût par personne qui peut bouleverser tout votre budget.</li>
          <li><strong>Les frais annexes</strong> : nettoyage, sécurité, chauffage, location de mobilier non comprise.</li>
          <li><strong>L'accès</strong> : parking insuffisant, route difficile, hébergements trop éloignés pour 80 % de vos invités.</li>
        </ul>
        <p>
          Aucun de ces pièges n'apparaît sur les photos. Ils se détectent en visite, avec les bonnes questions.
        </p>
      </ArticleSection>

      <ArticleSection title="Comment sécuriser la réservation ?">
        <p>
          Un coup de cœur ne suffit pas : il faut le transformer en réservation solide. Cela passe par la lecture
          complète du contrat, la vérification des conditions d'annulation et de report, la liste écrite de tout ce
          qui est inclus, et la confirmation des créneaux d'installation.
        </p>
        <p>
          C'est une étape où l'expérience compte : une wedding planner connaît les clauses qui coûtent cher quand on
          les découvre trop tard, et sait négocier les ajustements avant la signature.
        </p>
      </ArticleSection>

      <ArticleSection title="FAQ : choisir son lieu en Île-de-France">
        <h4>Combien de lieux faut-il visiter avant de décider ?</h4>
        <p>
          Trois à cinq visites suffisent si vos critères sont clairs en amont. Au-delà, vous accumulez de la
          confusion plus que du choix.
        </p>
        <h4>Quand faut-il réserver ?</h4>
        <p>
          Douze à dix-huit mois avant la date pour les samedis de mai à septembre. Sur les autres créneaux, six à
          douze mois restent confortables.
        </p>
        <h4>Faut-il privilégier un lieu avec hébergement ?</h4>
        <p>
          C'est un vrai confort si beaucoup d'invités viennent de loin, mais ce n'est pas indispensable si des
          solutions d'hébergement existent à proximité et que la logistique de retour est prévue.
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi Le Oui Parfait ?" highlight>
        <p>
          Nous connaissons les lieux de réception d'Île-de-France, leurs vraies contraintes et leurs vrais coûts.
          Nous vous aidons à définir vos critères, nous préparons les visites avec vous, et nous relisons les
          contrats avant signature.
        </p>
        <p>
          Résultat : un lieu choisi en connaissance de cause, qui porte votre mariage au lieu de le contraindre.
        </p>
      </ArticleSection>
    </ArticleLandingPage>
  );
}
