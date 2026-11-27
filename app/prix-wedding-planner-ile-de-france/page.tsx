import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleLandingPage, ArticleSection } from '@/components/ArticleLanding';

const url = 'https://leouiparfait.com/prix-wedding-planner-ile-de-france';

export const metadata: Metadata = {
  title: 'Prix wedding planner Île-de-France : combien ça coûte vraiment ?',
  description:
    'Prix wedding planner en Île-de-France : coordination jour J, organisation partielle ou clé en main. Fourchettes, facteurs de variation et comment choisir la bonne formule.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Prix wedding planner Île-de-France',
    description: 'Fourchettes par formule, facteurs de variation et méthode pour choisir.',
    url,
    type: 'article',
  },
};

export default function PrixWeddingPlannerIleDeFrancePage() {
  return (
    <ArticleLandingPage
      eyebrow="Guide Tarifs"
      title="Prix wedding planner Île-de-France : combien ça coûte vraiment ?"
      intro={
        "Si vous êtes ici, c'est que vous cherchez une réponse simple : combien coûte une wedding planner en Île-de-France, et surtout, est-ce que cela vaut vraiment le coup pour votre mariage.\n\nLa vraie question derrière le prix n'est jamais le chiffre lui-même. C'est : est-ce que je peux organiser cette journée sans erreurs coûteuses, sans charge mentale, et en profitant réellement du jour J ?\n\nDans cet article, vous allez voir les fourchettes de prix selon la formule, ce qui fait varier les montants, ce que beaucoup de couples sous-estiment, et comment choisir la prestation adaptée à votre situation."
      }
      image="/alliance.jpg"
    >
      <ArticleSection title="Quel est le prix d'une wedding planner en Île-de-France ?">
        <p>
          Il n'existe pas de tarif unique : le prix dépend essentiellement du niveau d'accompagnement choisi. À titre
          indicatif, voici les fourchettes de référence en Île-de-France :
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-[14px] border-collapse">
            <thead>
              <tr className="border-b-2 border-[#88b7b5]/40 text-left">
                <th className="py-3 pr-4 font-semibold text-[#4B4456]">Formule</th>
                <th className="py-3 pr-4 font-semibold text-[#4B4456]">Pour qui</th>
                <th className="py-3 font-semibold text-[#4B4456]">Fourchette indicative</th>
              </tr>
            </thead>
            <tbody className="text-[#5A5A5A]">
              <tr className="border-b border-[#e8e0dc]">
                <td className="py-3 pr-4 font-medium text-[#4B4456]">Coordination du jour J</td>
                <td className="py-3 pr-4">Vous avez tout réservé, vous voulez profiter</td>
                <td className="py-3 font-medium text-[#4B4456]">800 € à 2 000 €</td>
              </tr>
              <tr className="border-b border-[#e8e0dc]">
                <td className="py-3 pr-4 font-medium text-[#4B4456]">Organisation partielle</td>
                <td className="py-3 pr-4">Vous avez commencé, il reste des postes à structurer</td>
                <td className="py-3 font-medium text-[#4B4456]">1 500 € à 3 500 €</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-[#4B4456]">Organisation clé en main</td>
                <td className="py-3 pr-4">Vous déléguez l'ensemble du projet</td>
                <td className="py-3 font-medium text-[#4B4456]">3 000 € à 6 500 € et plus</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Ces montants sont des repères, pas des tarifs universels : deux mariages réunissant le même nombre
          d'invités peuvent demander des charges de travail très différentes.
        </p>
        <p>
          Chez Le Oui Parfait, la coordination du jour J (formule <strong>Harmonie</strong>) débute à
          <strong> 1 190 €</strong> et l'organisation complète (formule <strong>Signature</strong>) à
          <strong> 3 500 €</strong>.
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi les prix varient-ils autant ?">
        <p>
          Le prix d'une wedding planner reflète un seul facteur : le temps et la responsabilité que vous lui confiez.
          Quatre éléments pèsent principalement sur le devis :
        </p>
        <ul>
          <li><strong>Le niveau de délégation</strong> : une coordination du jour J représente quelques semaines de travail ; une organisation complète, plusieurs mois.</li>
          <li><strong>La complexité du mariage</strong> : nombre de lieux, de prestataires, d'invités, ambition scénographique.</li>
          <li><strong>Le temps restant</strong> : reprendre un projet à trois mois du jour J demande plus de densité de travail qu'un accompagnement étalé sur un an.</li>
          <li><strong>La présence le jour J</strong> : amplitude horaire et taille de l'équipe déployée.</li>
        </ul>
      </ArticleSection>

      <ArticleSection title="Ce que beaucoup de couples sous-estiment">
        <p>
          Le prix de la wedding planner apparaît immédiatement sur un devis ; le coût de l'organisation en solo, lui,
          est invisible — mais bien réel :
        </p>
        <ul>
          <li><strong>La charge mentale</strong> : planning, relances, arbitrages, coordination famille et prestataires pendant des mois.</li>
          <li><strong>Les erreurs coûteuses</strong> : timing imprécis, contrats incomplets, options oubliées, absence de plan B.</li>
          <li><strong>Le budget qui fuit</strong> : petites dépenses invisibles, décisions prises dans l'urgence, mauvais arbitrages.</li>
          <li><strong>Le jour J géré au lieu d'être vécu</strong> : le poste qu'aucun budget ne rachète une fois passé.</li>
        </ul>
      </ArticleSection>

      <ArticleSection title="Quelle formule pour quelle situation ?">
        <h4>Vous avez tout réservé mais voulez profiter du jour J</h4>
        <p>
          La coordination du jour J : on reprend votre dossier, on construit le déroulé, on briefe les prestataires
          et on pilote la journée. Vous gardez vos choix, vous perdez la gestion.
        </p>
        <h4>Vous avez commencé mais tout part dans tous les sens</h4>
        <p>
          L'organisation partielle : on reprend le projet là où vous en êtes, on structure ce qui reste, on corrige
          les trajectoires. La formule « anti-stress » des couples à mi-parcours.
        </p>
        <h4>Vous débutez et voulez déléguer sereinement</h4>
        <p>
          L'organisation clé en main : accompagnement complet du budget au jour J, pour avancer vite, bien, et sans
          charge mentale.
        </p>
        <p>
          <Link href="/tarifs" className="text-[#88b7b5] font-medium underline underline-offset-4 hover:text-[#6fa3a1] transition">
            Découvrir nos formules en détail →
          </Link>
        </p>
      </ArticleSection>

      <ArticleSection title="Dépense ou investissement ?">
        <p>
          Une wedding planner ne sert pas seulement à « trouver des prestataires ». Elle sert à cadrer le budget, à
          structurer le planning, à lire les contrats et à piloter la journée. Les erreurs qu'elle évite — réservations
          tardives, options cumulées, imprévus sans plan B — représentent souvent plus que son propre coût.
        </p>
        <p>
          Le vrai calcul n'est donc pas « combien ça coûte », mais « combien ça protège » : votre budget, votre
          énergie pendant un an, et votre journée elle-même.
        </p>
      </ArticleSection>

      <ArticleSection title="FAQ : prix d'une wedding planner">
        <h4>Peut-on trouver moins cher que ces fourchettes ?</h4>
        <p>
          Des offres très basses existent, mais elles cachent presque toujours un périmètre mince : peu de rendez-vous,
          pas de reprise du dossier, présence réduite le jour J. Comparez le contenu avant le montant.
        </p>
        <h4>Le prix dépend-il du nombre d'invités ?</h4>
        <p>
          Indirectement : plus d'invités signifie généralement plus de prestataires et plus de logistique, donc plus
          de travail de coordination. Mais deux mariages de même taille peuvent coûter très différemment selon leur
          complexité.
        </p>
        <h4>Comment savoir quel tarif correspond à mon projet ?</h4>
        <p>
          En le présentant : date, lieu, prestataires déjà réservés, nombre d'invités, état d'avancement. C'est
          l'échange — pas la plaquette — qui détermine la formule et le montant justes.
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi Le Oui Parfait ?" highlight>
        <p>
          Trois formules, un même niveau d'exigence : Harmonie pour la coordination du jour J dès 1 190 €, Élégance
          pour l'organisation partielle sur mesure, Signature pour l'organisation complète dès 3 500 €.
        </p>
        <p>
          Showroom à Ris-Orangis, équipe traiteur intégrée, démarche transparente : vous savez ce que vous payez, et
          surtout ce que vous protégez.
        </p>
      </ArticleSection>
    </ArticleLandingPage>
  );
}
