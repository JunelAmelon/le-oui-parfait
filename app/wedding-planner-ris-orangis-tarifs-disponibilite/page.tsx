import type { Metadata } from 'next';
import Link from 'next/link';
import { ArticleLandingPage, ArticleSection } from '@/components/ArticleLanding';

const url = 'https://leouiparfait.com/wedding-planner-ris-orangis-tarifs-disponibilite';

export const metadata: Metadata = {
  title: 'Wedding planner Ris-Orangis : tarifs, formules et disponibilité',
  description:
    'Wedding planner à Ris-Orangis (91) : tarifs par formule — coordination jour J, organisation partielle, clé en main — et comment vérifier la disponibilité pour votre date.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Wedding planner Ris-Orangis : tarifs et disponibilité',
    description: 'Tarifs par formule et vérification de disponibilité pour votre date.',
    url,
    type: 'article',
  },
};

export default function WeddingPlannerRisOrangisTarifsPage() {
  return (
    <ArticleLandingPage
      eyebrow="Ris-Orangis"
      title="Wedding planner Ris-Orangis : tarifs, formules et disponibilité"
      intro={
        "Vous cherchez une wedding planner à Ris-Orangis ou dans le sud de l'Essonne, et deux questions dominent : combien ça coûte, et est-ce qu'elle sera disponible pour votre date ?\n\nLes deux se répondent rapidement — encore faut-il savoir quelle formule correspond à votre situation, car c'est elle qui détermine le tarif.\n\nDans cet article, vous allez voir les fourchettes de prix par formule à Ris-Orangis, l'intérêt de choisir une wedding planner locale, et comment vérifier la disponibilité pour votre date en quelques minutes."
      }
      image="/feu-artifice-lanternes-mariage.jpg"
    >
      <ArticleSection title="Combien coûte une wedding planner à Ris-Orangis ?">
        <p>
          Comme partout en Île-de-France, le prix dépend du niveau d'accompagnement. Les fourchettes de référence :
        </p>
        <ul>
          <li><strong>Coordination du jour J</strong> : 800 € à 2 000 € — pour les couples qui ont tout organisé et veulent profiter.</li>
          <li><strong>Organisation partielle</strong> : 1 500 € à 3 500 € — pour reprendre et structurer un projet déjà commencé.</li>
          <li><strong>Organisation clé en main</strong> : 3 000 € à 6 500 € et plus — pour déléguer le projet complet.</li>
        </ul>
        <p>
          Chez Le Oui Parfait, dont le showroom se situe à Ris-Orangis même, la coordination du jour J (formule
          <strong> Harmonie</strong>) débute à <strong>1 190 €</strong> et l'organisation complète (formule
          <strong> Signature</strong>) à <strong>3 500 €</strong>.
        </p>
        <p>
          <Link href="/tarifs" className="text-[#88b7b5] font-medium underline underline-offset-4 hover:text-[#6fa3a1] transition">
            Découvrir le détail de nos formules →
          </Link>
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi choisir une wedding planner locale ?">
        <p>
          La proximité n'est pas un détail de confort : c'est un avantage opérationnel réel.
        </p>
        <ul>
          <li><strong>La connaissance du terrain</strong> : lieux de réception de l'Essonne et du sud francilien, prestataires locaux, contraintes réelles des sites.</li>
          <li><strong>Des rendez-vous faciles</strong> : travailler ensemble sur place, au showroom, plutôt qu'en visio à distance.</li>
          <li><strong>La réactivité le jour J</strong> : une équipe proche du lieu, qui connaît les accès et les aléas locaux.</li>
        </ul>
        <p>
          À Ris-Orangis, nous sommes au carrefour des mariages de l'Essonne, du Val-de-Marne et du sud parisien : une
          zone que nous connaissons par cœur.
        </p>
      </ArticleSection>

      <ArticleSection title="Comment vérifier la disponibilité pour votre date ?">
        <p>
          C'est l'étape la plus simple — et celle que beaucoup retardent inutilement. Un message suffit : votre date,
          votre lieu s'il est réservé, votre nombre d'invités approximatif, et l'état d'avancement de votre projet.
        </p>
        <p>
          Avec ces éléments, nous vous répondons en moins de 30 minutes sur la disponibilité et la formule la plus
          adaptée. Pas de formulaire interminable, pas d'engagement : un échange, une réponse claire.
        </p>
        <p>
          <Link href="/ile-de-france/91-essonne" className="text-[#88b7b5] font-medium underline underline-offset-4 hover:text-[#6fa3a1] transition">
            Voir notre accompagnement en Essonne →
          </Link>
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi c'est rentable, même avant le jour J">
        <ul>
          <li>Vous évitez les erreurs de timing : cérémonie, photos, repas, soirée.</li>
          <li>Vous gagnez des dizaines d'heures de recherches, devis et relances.</li>
          <li>Vous avancez avec une méthode claire — et des plans B prêts.</li>
          <li>Et le jour venu, vous vivez votre mariage au lieu de le coordonner.</li>
        </ul>
      </ArticleSection>

      <ArticleSection title="FAQ : wedding planner à Ris-Orangis">
        <h4>Intervenez-vous en dehors de Ris-Orangis ?</h4>
        <p>
          Oui : toute l'Essonne et l'Île-de-France — Évry-Courcouronnes, Corbeil-Essonnes, Sainte-Geneviève-des-Bois,
          Paris et les départements limitrophes.
        </p>
        <h4>Peut-on venir au showroom ?</h4>
        <p>
          Bien sûr : c'est même la meilleure façon de démarrer. Un rendez-vous sur place permet de présenter votre
          projet, de voir notre univers et de repartir avec un cap clair.
        </p>
        <h4>Quelle avance faut-il pour réserver ?</h4>
        <p>
          Douze à dix-huit mois pour une organisation complète ; deux à quatre mois suffisent pour une coordination
          du jour J. Dans tous les cas, vérifiez la date tôt : les samedis de saison partent vite.
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi Le Oui Parfait ?" highlight>
        <p>
          Notre showroom est à Ris-Orangis : nous sommes la wedding planner de proximité de tout le sud francilien,
          avec une équipe traiteur intégrée et un laboratoire culinaire à Linas. Une seule maison pour votre
          organisation et votre repas.
        </p>
        <p>
          Envoyez-nous votre date : en moins de 30 minutes, vous savez si nous sommes disponibles et quelle formule
          vous correspond.
        </p>
      </ArticleSection>
    </ArticleLandingPage>
  );
}
