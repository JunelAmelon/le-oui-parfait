import type { Metadata } from 'next';
import { ArticleLandingPage, ArticleSection } from '@/components/ArticleLanding';

const url = 'https://leouiparfait.com/organiser-mariage-civil-et-ceremonie';

export const metadata: Metadata = {
  title: 'Mariage civil + cérémonie : comment organiser la journée sans stress ?',
  description:
    'Mariage civil + cérémonie laïque : méthode pour construire le déroulé, gérer les trajets et les invités entre les lieux, et erreurs de timing à éviter.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Mariage civil + cérémonie : organiser sans stress',
    description: 'Méthode de déroulé, gestion des trajets et erreurs de timing à éviter.',
    url,
    type: 'article',
  },
};

export default function OrganiserMariageCivilEtCeremoniePage() {
  return (
    <ArticleLandingPage
      eyebrow="Organisation"
      title="Mariage civil + cérémonie : comment organiser la journée sans stress ?"
      intro={
        "Mairie le matin, cérémonie laïque l'après-midi, vin d'honneur puis réception : c'est le format le plus fréquent — et mécaniquement le plus complexe à orchestrer. Deux ou trois lieux, autant de déplacements, des invités à guider, et un timing qui ne pardonne pas les retards.\n\nLa difficulté n'est pas dans chaque moment, mais dans les transitions : c'est entre les lieux que les journées se dégradent — invités perdus, photos écourtées, cocktail retardé, dîner décalé.\n\nDans cet article, vous allez voir la méthode pour construire un déroulé solide entre mairie, cérémonie et réception, les points critiques à anticiper, et les erreurs de timing les plus fréquentes."
      }
      image="/mairie.jpg"
    >
      <ArticleSection title="Pourquoi ce format est-il le plus délicat à orchestrer ?">
        <p>
          Chaque lieu ajouté multiplie les contraintes : horaires fixes de la mairie, trajets à calculer avec marge,
          installations à coordonner sur plusieurs sites, et une centaine d'invités à déplacer sans en perdre.
        </p>
        <p>
          Contrairement à un mariage « tout au même endroit », le format multi-lieux impose un pilotage actif : sans
          lui, les transitions absorbent toute l'énergie de la journée.
        </p>
      </ArticleSection>

      <ArticleSection title="Comment construire un déroulé qui tient la route ?">
        <h4>1. Fixer les horaires non négociables</h4>
        <p>
          L'heure de la mairie est imposée ; l'horaire de fin du lieu l'est presque toujours. Ce sont les deux bornes
          autour desquelles tout le reste se construit, en partant de la fin si nécessaire.
        </p>
        <h4>2. Calculer les trajets avec leurs vraies marges</h4>
        <p>
          Un trajet de quinze minutes n'est jamais quinze minutes : il faut compter le regroupement des invités, le
          stationnement, la circulation, et le temps que chacun s'installe. Prévoyez toujours une marge de 20 à
          30 minutes par transition.
        </p>
        <h4>3. Construire le déroulé minute par minute</h4>
        <p>
          Chaque étape a une heure de début, une durée, un responsable et un signal de transition. Ce document,
          partagé avec tous les prestataires, est la colonne vertébrale de la journée.
        </p>
        <h4>4. Prévoir qui guide les invités</h4>
        <p>
          Entre la mairie, la cérémonie et la réception, vos invités doivent savoir où aller sans vous solliciter :
          itinéraire dans le faire-part ou le site, référent sur place, et quelqu'un qui annonce les déplacements.
        </p>
      </ArticleSection>

      <ArticleSection title="Les points critiques à anticiper">
        <ul>
          <li><strong>Le retard des préparatifs</strong> : une coiffure qui prend du retard décale la mairie, qui décale la cérémonie, qui décale le repas. Les retards du matin se paient le soir.</li>
          <li><strong>Les trajets sous-estimés</strong> : parking plein, circulation, invités qui se perdent entre deux lieux.</li>
          <li><strong>La météo sur les extérieurs</strong> : une cérémonie dehors exige un plan B équivalent, pas un plan B de fortune.</li>
          <li><strong>Les installations parallèles</strong> : pendant que vous êtes à la mairie, quelqu'un doit recevoir le traiteur, le fleuriste et le DJ sur le lieu de réception.</li>
        </ul>
      </ArticleSection>

      <ArticleSection title="Les erreurs de timing les plus fréquentes">
        <ul>
          <li>Programmer les photos de couple au moment où tout le monde transite : elles seront écourtées ou stressées.</li>
          <li>Collarder les étapes sans aucun temps tampon : le premier retard casse toute la chaîne.</li>
          <li>Oublier que le vin d'honneur absorbe le retard accumulé — et que le dîner démarre plus tard que prévu.</li>
          <li>N'avoir personne de dédié au pilotage : le jour J, le déroulé a besoin d'un gardien, pas d'un espoir.</li>
        </ul>
      </ArticleSection>

      <ArticleSection title="FAQ : mairie + cérémonie + réception">
        <h4>Faut-il prévoir une pause entre la mairie et la cérémonie ?</h4>
        <p>
          Oui, presque toujours : vos invités ont besoin de respirer, et vous avez besoin d'une marge pour les
          photos et le trajet. Une transition trop serrée met toute la journée sous pression.
        </p>
        <h4>Comment gérer les invités entre les lieux ?</h4>
        <p>
          Communication en amont (adresses et horaires clairs), un référent qui annonce les départs, et idéalement
          un plan d'accès partagé. À partir de plusieurs lieux, la coordination devient vraiment précieuse.
        </p>
        <h4>La coordination du jour J suffit-elle pour ce format ?</h4>
        <p>
          Oui, et c'est même le cas où elle est la plus rentable : plus il y a de lieux et de transitions, plus le
          pilotage change l'expérience — pour vous comme pour vos invités.
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi Le Oui Parfait ?" highlight>
        <p>
          Les journées multi-lieux sont notre quotidien : nous construisons le déroulé, calculons les transitions,
          brieffons chaque prestataire et pilotons le timing sur le terrain — y compris pendant que vous êtes à la
          mairie et que les installations continuent sur le lieu de réception.
        </p>
        <p>
          Résultat : des transitions invisibles pour vos invités, et une journée qui coule au lieu de courir.
        </p>
      </ArticleSection>
    </ArticleLandingPage>
  );
}
