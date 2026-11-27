import type { Metadata } from 'next';
import { ArticleLandingPage, ArticleSection } from '@/components/ArticleLanding';

const url = 'https://leouiparfait.com/wedding-planner-vs-organiser-seul';

export const metadata: Metadata = {
  title: 'Wedding planner ou organiser seul : la comparaison honnête (coût, stress, erreurs)',
  description:
    'Wedding planner ou organiser son mariage seul : comparaison honnête du coût réel, de la charge mentale, des erreurs et de la journée vécue. Pour décider sans regret.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Wedding planner ou organiser seul : comparaison honnête',
    description: 'Coût réel, charge mentale, erreurs : le comparatif pour décider sereinement.',
    url,
    type: 'article',
  },
};

export default function WeddingPlannerVsOrganiserSeulPage() {
  return (
    <ArticleLandingPage
      eyebrow="Décision"
      title="Wedding planner ou organiser seul : la comparaison honnête (coût, stress, erreurs)"
      intro={
        "C'est LA question que presque tous les couples se posent : organiser son mariage soi-même, ou se faire accompagner ? Si vous hésitez, c'est normal — c'est une vraie décision, avec des arguments des deux côtés.\n\nL'erreur serait de comparer « avec ou sans » uniquement en euros. La vraie comparaison porte sur trois choses : le coût réel, la charge mentale, et ce que vous vivrez le jour J.\n\nDans cet article, nous comparons honnêtement les deux options — quand organiser seul fonctionne, quand il dérape, et comment choisir sans regret."
      }
      image="/photographe-mariage-en-action.jpg"
    >
      <ArticleSection title="Organiser son mariage seul : ce qui marche, ce qui dérape">
        <p>
          Organiser seul peut tout à fait fonctionner — nous ne le nierons pas. Cela demande du temps disponible, une
          bonne méthode, un couple aligné sur les décisions, et la capacité à absorber la logistique sans craquer.
        </p>
        <p>
          Là où l'organisation solo dérape, c'est presque toujours sur les mêmes points : les prestataires réservés
          trop tard, le budget qui dérive par petites options, les contrats lus trop vite, et un dernier mois qui
          concentre tout ce qui a été reporté. Et le jour J, quelqu'un doit bien tenir les fils — et ce quelqu'un
          devient vous, ou vos témoins.
        </p>
      </ArticleSection>

      <ArticleSection title="Ce qu'une wedding planner change réellement">
        <ul>
          <li><strong>La méthode</strong> : un rétroplanning, des priorités, des points de contrôle au lieu d'une liste de choses « à faire un jour ».</li>
          <li><strong>Le temps</strong> : recherches, devis et relances sont portés pour vous ; vous ne gardez que les décisions.</li>
          <li><strong>La qualité des choix</strong> : prestataires déjà qualifiés, contrats relus, pièges connus d'avance.</li>
          <li><strong>Le jour J</strong> : un pilote dédié pendant que vous vivez la journée.</li>
        </ul>
        <p>
          La différence essentielle n'est pas dans le résultat visible — c'est dans ce que vous aurez traversé pour
          l'atteindre.
        </p>
      </ArticleSection>

      <ArticleSection title="La comparaison honnête">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl bg-[#f4f1f7] border border-[#e8e0dc] p-6">
            <p className="font-baskerville text-lg text-[#4B4456]">Organiser seul</p>
            <ul className="mt-3 space-y-2 list-disc pl-5 text-[#5A5A5A]">
              <li>Pas de coût d'accompagnement direct</li>
              <li>Contrôle total de chaque décision</li>
              <li>Mais des centaines d'heures de travail</li>
              <li>La charge mentale sur un an</li>
              <li>Le risque d'erreurs coûteuses et de stress le jour J</li>
            </ul>
          </div>
          <div className="rounded-xl bg-[#f4f1f7] border border-[#88b7b5]/50 p-6">
            <p className="font-baskerville text-lg text-[#4B4456]">Avec une wedding planner</p>
            <ul className="mt-3 space-y-2 list-disc pl-5 text-[#5A5A5A]">
              <li>Une méthode et un pilotage du budget</li>
              <li>Des décisions plus rapides, sur options qualifiées</li>
              <li>Moins d'erreurs, moins de stress</li>
              <li>Une journée du jour J vécue pleinement</li>
              <li>Mais un coût d'accompagnement à prévoir</li>
            </ul>
          </div>
        </div>
        <p>
          En résumé : organiser seul économise l'accompagnement ; se faire accompagner économise le temps, les
          erreurs et la journée elle-même.
        </p>
      </ArticleSection>

      <ArticleSection title="Pour qui chaque option est-elle faite ?">
        <p>
          <strong>Organiser seul</strong> vous convient si vous disposez de temps réel chaque semaine, si la
          logistique ne vous effraie pas, si votre projet reste simple, et si quelqu'un de fiable peut tenir les fils
          le jour J.
        </p>
        <p>
          <strong>L'accompagnement</strong> devient logique quand votre emploi du temps est dense, quand le mariage
          est complexe (grande jauge, plusieurs lieux, beaucoup de prestataires), ou simplement quand vous refusez
          de passer le jour J à gérer. Et si vous hésitez entre les deux, l'organisation partielle existe
          précisément pour cela.
        </p>
      </ArticleSection>

      <ArticleSection title="FAQ : organiser seul ou avec une wedding planner ?">
        <h4>Une wedding planner fait-elle vraiment économiser de l'argent ?</h4>
        <p>
          Indirectement, souvent : arbitrages pris tôt, contrats relus, erreurs évitées, dépenses invisibles
          anticipées. Mais son vrai rendement est sur le temps et la sérénité — les économies viennent en bonus.
        </p>
        <h4>Peut-on organiser seul puis se faire aider en cours de route ?</h4>
        <p>
          Oui, c'est même un cas très fréquent : la formule d'organisation partielle reprend votre projet là où vous
          en êtes, sans tout recommencer.
        </p>
        <h4>Et si je veux juste déléguer le jour J ?</h4>
        <p>
          C'est la coordination du jour J : vous organisez, nous pilotons. La formule la plus choisie par les couples
          qui aiment organiser mais refusent de gérer le jour venu.
        </p>
      </ArticleSection>

      <ArticleSection title="Pourquoi Le Oui Parfait ?" highlight>
        <p>
          Notre conviction : le choix n'est pas « tout ou rien ». Coordination du jour J, organisation partielle ou
          clé en main — il existe un niveau d'accompagnement adapté à chaque couple et à chaque budget.
        </p>
        <p>
          Venez nous présenter votre projet : nous vous dirons honnêtement quelle formule a du sens pour vous — y
          compris si c'est d'organiser seul.
        </p>
      </ArticleSection>
    </ArticleLandingPage>
  );
}
