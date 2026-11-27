import Link from 'next/link';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { recentPosts, relatedPosts } from '@/lib/blog-posts';

const phoneNumber = '33687217118';
const ctaMessage =
  'Bonjour Kathy, je souhaite être conseillé(e) sur la formule la plus adaptée (jour J / partielle / complète). Pouvez-vous vérifier la disponibilité de ma date ?';
const ctaWaHref = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(ctaMessage)}`;

function ArticleCtaCard(): ReactNode {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-gray-200">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/animation-background.jpg')" }}
      />
      <div className="absolute inset-0 bg-[#4B4456]/70" />

      <div className="relative p-7 sm:p-8">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
            Disponibilité et conseil
          </p>
          <h4 className="font-baskerville text-2xl sm:text-3xl text-white">
            Vous ne savez pas quelle formule est la plus adaptée à votre mariage ?
          </h4>
          <p className="text-white leading-relaxed">
            Nous pouvons vous orienter en fonction de votre situation et vérifier la disponibilité de votre date.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={ctaWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/50"
            >
              Contacter sur WhatsApp
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur-sm hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              Demander un devis
            </Link>
          </div>

          <p className="text-xs text-white/70">Réponse en moins de 30 minutes</p>
        </div>
      </div>
    </div>
  );
}

export function ArticleLandingPage({
  title,
  intro,
  image,
  date = '28 Juin 2026',
  author = 'Le Oui Parfait',
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  date?: string;
  author?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Header - fond violet + métadonnées */}
        <section className="bg-[#4B4456] pt-32 pb-16">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-2">
                <h1 className="font-baskerville text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
                  {title}
                </h1>
              </div>
              <div className="text-white/80 text-sm space-y-1">
                <p className="uppercase tracking-wider text-xs">Par</p>
                <p className="text-white font-medium">{author}</p>
                <p className="uppercase tracking-wider text-xs pt-2">Le {date}</p>
                <p className="text-[#88b7b5] pt-2">0 Commentaire</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contenu principal + sidebar */}
        <section className="py-12 bg-[#f4f1f7]">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] mb-10">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="mb-10">
                  <h2 className="font-baskerville text-2xl lg:text-3xl text-[#4A4A4A] mb-6">
                    Introduction
                  </h2>
                  <div className="space-y-4">
                    {intro
                      .split('\n')
                      .map((l) => l.trim())
                      .filter(Boolean)
                      .map((line, i) => (
                        <p key={i} className="text-[#5A5A5A] leading-relaxed text-base lg:text-lg">
                          {line}
                        </p>
                      ))}
                  </div>
                </div>

                {children}

                <ArticleCtaCard />
              </div>

              {/* Sidebar */}
              <div className="space-y-8">
                <div className="bg-white p-6 border-t-4 border-[#88b7b5]">
                  <h3 className="font-baskerville text-xl text-[#4A4A4A] mb-4">
                    S'abonner
                  </h3>
                  <p className="text-sm text-[#5A5A5A] mb-4 leading-relaxed">
                    Rejoignez notre communauté et recevez chaque semaine nos meilleurs conseils.
                    <span className="text-[#88b7b5]"> Inscrivez-vous</span> maintenant
                  </p>
                  <input
                    type="email"
                    placeholder="Entrez votre email"
                    className="w-full px-4 py-3 border border-gray-200 text-sm mb-3 focus:outline-none focus:border-[#88b7b5]"
                  />
                  <Button className="w-full uppercase tracking-[0.15em] text-xs bg-white text-[#4A4A4A] border border-gray-300 hover:bg-[#88b7b5] hover:text-white hover:border-[#88b7b5] py-3 font-medium transition-all">
                    S'abonner
                  </Button>
                </div>

                <div>
                  <h3 className="font-baskerville text-xl text-[#4A4A4A] mb-6 pb-2 border-b border-gray-200">
                    Articles Récents
                  </h3>
                  <div className="space-y-4">
                    {recentPosts.map((post, index) => (
                      <Link
                        key={index}
                        href={`/blog/${post.slug}`}
                        className="flex gap-4 group"
                      >
                        <div className="relative w-20 h-20 flex-shrink-0 overflow-hidden">
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="flex flex-col justify-center">
                          <h4 className="text-sm text-[#4A4A4A] leading-snug group-hover:text-[#88b7b5] transition-colors font-medium">
                            {post.title}
                          </h4>
                          <p className="text-xs text-[#88b7b5] mt-1 uppercase tracking-wider">
                            {post.date}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Articles similaires */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#5A5A5A] mb-8">
              ARTICLES SIMILAIRES
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((post, index) => (
                <Link
                  key={index}
                  href={`/blog/${post.slug}`}
                  className="group"
                >
                  <div className="relative h-48 overflow-hidden mb-4">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="font-baskerville text-lg text-[#4A4A4A] mb-2 group-hover:text-[#88b7b5] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[#88b7b5]">
                    {post.date}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export function ArticleSection({
  title,
  highlight = false,
  children,
}: {
  title: string;
  highlight?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="mb-10">
      <h3 className="font-baskerville text-xl lg:text-2xl text-[#4A4A4A] mb-4">{title}</h3>
      <div
        className={`text-[#5A5A5A] leading-relaxed space-y-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_h3]:font-baskerville [&_h3]:text-lg [&_h3]:text-[#4B4456] [&_h3]:pt-2 [&_h4]:font-semibold [&_h4]:text-[#4A4A4A] [&_h4]:text-base [&_h4]:lg:text-lg [&_h4]:pt-2 [&_strong]:text-[#4B4456] [&_a]:text-[#88b7b5] [&_a]:underline [&_a]:underline-offset-4 ${
          highlight ? 'rounded-xl border border-[#88b7b5]/40 bg-white p-5' : ''
        }`}
      >
        {children}
      </div>
    </div>
  );
}
