import type { Metadata } from 'next';
import { ArticleLandingPage, ArticleSection } from '@/components/ArticleLanding';

const url = 'https://leouiparfait.com/budget-mariage-80-invites-ile-de-france';

export const metadata: Metadata = {
  title: 'Quel budget prévoir pour un mariage de 80 personnes en Île-de-France ?',
  description:
    'Budget mariage 80 invités en Île-de-France : répartition par poste, fourchettes réalistes, pièges qui font déraper et méthode pour garder un budget maîtrisé.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Budget mariage 80 invités en Île-de-France',
    description: 'Répartition par poste, fourchettes et méthode pour maîtriser le budget.',
    url,
    type: 'article',
  },
};

export default function BudgetMariage80IDFPage() {
  return (
    <ArticleLandingPage
      eyebrow="Budget Mariage"
      title="Quel budget prévoir pour un mariage de 80 personnes en Île-de-France ?"
      intro={
        "Quatre-vingts invités, c'est le format le plus classique d'un mariage en Île-de-France. Assez grand pour une vraie fête, assez maîtrisé pour garder de l'élégance dans les détails. Mais c'est aussi le format où le budget peut déraper sans qu'on s'en rende compte.\n\nLa difficulté n'est pas de trouver un chiffre moyen sur internet. C'est de comprendre où va réellement l'argent, ce qui fait varier les montants, et où se cachent les dépassements.\n\nDans cet article, vous allez voir la répartition du budget par poste, les fourchettes réalistes en Île-de-France, et la méthode pour garder un mariage de 80 personnes sous contrôle, sans sacrifier le résultat."
      }
      image="/table mariage.webp"
    >
      <ArticleSection title="Quel est le budget moyen pour 80 invités en Île-de-France ?">
        <p>
          En Île-de-France, un mariage de 80 personnes représente généralement un budget global situé entre
          <strong> 25 000 € et 50 000 €</strong>, selon le niveau de prestation choisi. En dessous de cette fourchette,
          le mariage reste possible mais demande des arbitrages nets. Au-dessus, vous entrez dans des prestations
          haut de gamme sur plusieurs postes.
        </p>
        <p>
          Ce chiffre ne veut rien dire seul : deux mariages de 80 invités peuvent coûter le double l'un de l'autre
          selon le lieu, le traiteur et les ambitions de décoration. Ce qui compte, c'est la répartition.
        </p>
      </ArticleSection>

      <ArticleSection title="Comment se répartit le budget par poste ?">
        <p>
          Pour un mariage de 80 personnes, voici la répartition que nous constatons le plus souvent en
          Île-de-France :
        </p>
        <ul>
          <li><strong>Lieu de réception</strong> : 15 à 25 % du budget total.</li>
          <li><strong>Traiteur et boissons</strong> : 30 à 40 % — le poste le plus lourd, calculé par personne.</li>
          <li><strong>Photo et vidéo</strong> : 8 à 12 %.</li>
          <li><strong>Décoration et fleurs</strong> : 8 à 15 % selon l'ambition scénographique.</li>
          <li><strong>Animation et musique</strong> : 5 à 10 %.</li>
          <li><strong>Tenues, beauté et alliances</strong> : 8 à 12 %.</li>
          <li><strong>Papeterie, cadeaux, logistique</strong> : 5 %.</li>
        </ul>
        <p>
          Cette grille n'est pas une règle absolue, mais un garde-fou : quand un poste dépasse sa zone, il faut
          arbitrer ailleurs, en connaissance de cause.
        </p>
      </ArticleSection>

      <ArticleSection title="Quels sont les postes qui font varier le budget ?">
        <h4>Le lieu</h4>
        <p>
          C'est la variable la plus sensible. Un domaine avec hébergement, un hôtel particulier ou une salle
          municipale ne jouent pas dans la même catégorie. Certains lieux imposent aussi leur traiteur, ce qui verrouille
          votre second poste de dépense.
        </p>
        <h4>Le traiteur</h4>
        <p>
          Calculé par personne, il monte vite : cocktail, dîner, pièce montée, boissons, personnel de service et heures
          supplémentaires s'additionnent. À 80 invités, chaque euro ajouté au menu pèse 80 euros.
        </p>
        <h4>La décoration</h4>
        <p>
          La différence se joue moins sur les objets que sur l'ampleur : composition florale par table, arche de
          cérémonie, mise en lumière, mobilier loué. Un budget déco peut doubler sans que le résultat paraisse deux
          fois plus beau si les choix ne sont pas pilotés.
        </p>
      </ArticleSection>

      <ArticleSection title="Les pièges qui font déraper le budget">
        <ul>
          <li>Les options traiteur ajoutées au fil de l'eau : ateliers, bar à cocktails, heures supplémentaires.</li>
          <li>Les petits achats déco cumulés, qui finissent par représenter un poste entier.</li>
          <li>La logistique non anticipée : transport, installation, location de matériel, hébergement.</li>
          <li>Les réservations tardives, qui réduisent le choix et gonflent les prix.</li>
          <li>L'absence de marge imprévus : il en faut toujours une, autour de 5 à 10 %.</li>
        </ul>
      </ArticleSection>

      <ArticleSection title="Comment garder un budget maîtrisé ?">
        <p>
          La méthode est simple à énoncer et difficile à tenir seul : fixer des priorités, attribuer une enveloppe par
          poste, suivre les dépenses au fur et à mesure, et trancher les arbitrages tôt plutôt que dans l'urgence.
        </p>
        <p>
          C'est exactement le rôle d'une wedding planner : elle structure le budget dès le départ, identifie les
          postes qui dérivent, négocie et sécurise les contrats. Paradoxalement, c'est souvent là que son
          accompagnement se rembourse.
        </p>
      </ArticleSection>

      <ArticleSection title="FAQ : budget mariage 80 personnes">
        <h4>Peut-on faire un beau mariage de 80 personnes avec un budget serré ?</h4>
        <p>
          Oui, à condition d'accepter des arbitrages clairs : un lieu plus simple, un format cocktail plutôt qu'un
          dîner assis, une décoration concentrée sur deux moments forts plutôt que dispersée partout.
        </p>
        <h4>Quel poste rogner en priorité si le budget dépasse ?</h4>
        <p>
          Jamais la nourriture ni le photographe : c'est ce que vos invités vivent et ce qu'il vous restera. La
          décoration et les animations offrent les marges de manœuvre les plus saines.
        </p>
        <h4>Faut-il prévoir une marge pour les imprévus ?</h4>
        <p>
          Toujours. Comptez 5 à 10 % du budget total : conditions météo, ajustements de dernière minute, invités
          supplémentaires. Cette marge n'est presque jamais inutilisée.
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi Le Oui Parfait ?" highlight>
        <p>
          Nous construisons avec vous un budget réaliste et piloté : enveloppes par poste, priorisation claire,
          lecture fine des devis et des contrats. Notre maison dispose aussi de sa propre équipe traiteur, ce qui
          sécurise le poste le plus lourd de votre budget.
        </p>
        <p>
          Résultat : un mariage de 80 invités élégant et maîtrisé, sans les dépenses invisibles qui plombent les
          budgets improvisés.
        </p>
      </ArticleSection>
    </ArticleLandingPage>
  );
}
