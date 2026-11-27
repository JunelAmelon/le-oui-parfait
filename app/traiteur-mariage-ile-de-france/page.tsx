import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { TraiteurShowcase } from '@/components/TraiteurShowcase';
import type { Metadata } from 'next';

const url = 'https://leouiparfait.com/traiteur-mariage-ile-de-france';

export const metadata: Metadata = {
  title: 'Le Traiteur Parfait | Traiteur mariage & événements',
  description:
    'Une cuisine de mariage généreuse, élégante et personnalisée signée Le Oui Parfait : menus sur-mesure, dégustation, service clé en main par une brigade membre des Toques Blanches Internationales.',
  alternates: { canonical: url },
  openGraph: {
    title: 'Le Traiteur Parfait | Le Oui Parfait',
    description:
      'Traiteur de mariage & événements : cuisine généreuse et personnalisée, menus sur-mesure, service clé en main en Île-de-France.',
    url,
    type: 'website',
  },
};

export default function TraiteurPage() {
  return (
    <div className="min-h-screen bg-[#f4f1f7]">
      <Header />
      <main>
        <TraiteurShowcase />
      </main>
      <Footer />
    </div>
  );
}
