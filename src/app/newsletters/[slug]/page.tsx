import type { ReactElement } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { HeroParallaxLayer } from "@/components/motion/HeroParallaxLayer";
import { NewsletterCard } from "@/components/sections/NewsletterCard";
import { ShareButtons } from "@/components/sections/ShareButtons";
import { CrownWatermark } from "@/components/ui/CrownWatermark";
import { HeritageIcon } from "@/components/ui/HeritageIcon";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { SectionErrorBoundary } from "@/components/ui/SectionErrorBoundary";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { NEWSLETTER_POSTS, getNewsletterBySlug } from "@/lib/newsletter-data";
import { ROUTES } from "@/lib/routes";

interface NewsletterPageProps {
  readonly params: Promise<{ slug: string }>;
}

export const generateStaticParams = (): { slug: string }[] =>
  NEWSLETTER_POSTS.map((post) => ({ slug: post.slug }));

export const generateMetadata = async ({ params }: NewsletterPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const post = getNewsletterBySlug(slug);
  return post ? { title: post.title, description: post.excerpt } : { title: "Newsletter" };
};

const NewsletterArticlePage = async ({ params }: NewsletterPageProps): Promise<ReactElement> => {
  const { slug } = await params;
  const post = getNewsletterBySlug(slug);
  if (!post) {
    notFound();
  }

  const more = NEWSLETTER_POSTS.filter((item) => item.slug !== post.slug).slice(0, 3);
  const linkClass = "text-royal underline underline-offset-2 hover:text-plum";

  return (
    <SectionErrorBoundary>
      <article>
        <header className="relative overflow-hidden bg-lavender">
          <HeroParallaxLayer mode="background" className="pointer-events-none absolute inset-0 origin-top">
            <CrownWatermark
              stroke="rgba(75,42,104,0.06)"
              className="absolute -right-10 top-8 hidden w-[420px] sm:block lg:w-[520px]"
            />
          </HeroParallaxLayer>
          <HeroParallaxLayer mode="content" className="relative mx-auto w-full max-w-[880px] px-5 py-12 sm:px-8 lg:py-[52px]">
            <p className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-white px-3 py-1 text-[12px] font-bold leading-4 text-plum">
                {post.category}
              </span>
              <span className="text-[13px] leading-5 text-charcoal-subtle">
                {post.date} · {post.readTime}
              </span>
            </p>
            <h1 className="mt-4 font-serif text-[40px] font-medium leading-[44px] sm:text-[50px] sm:leading-[54px] lg:text-[56px] lg:leading-[60px]">
              {post.title}
            </h1>
            <p className="t-lead mt-5 max-w-[680px] text-charcoal">{post.excerpt}</p>
            <div className="mt-7 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-royal text-gold">
                <HeritageIcon name="crown" className="h-5 w-5" />
              </span>
              <p className="text-[14px] leading-5">
                <strong className="block font-bold text-plum">The Crowned Heritage team</strong>
                <span className="text-charcoal-subtle">Written by {post.author}</span>
              </p>
            </div>
          </HeroParallaxLayer>
        </header>

        <div className="mx-auto w-full max-w-[1000px] px-5 pt-8 sm:px-8 lg:pt-10">
          <div className="h-[240px] overflow-hidden rounded-band sm:h-[340px] lg:h-[400px]">
            <HeroParallaxLayer mode="inline" className="-my-10 h-[calc(100%+5rem)]">
              <PhotoPlaceholder
                label={post.photoLabel.replace(/^Illustration:/, "Story illustration:")}
                src={post.image}
                tone="mid"
                className="h-full"
              />
            </HeroParallaxLayer>
          </div>
          <p className="mt-3 text-[13px] leading-5 text-charcoal-subtle">{post.caption}</p>
        </div>

        <div className="mx-auto w-full max-w-[760px] px-5 pb-16 pt-8 sm:px-8 lg:pb-[72px]">
          {post.body.map((block, index) => {
            switch (block.type) {
              case "h2":
                return (
                  <h2 key={index} className="mt-10 font-serif text-[32px] font-medium leading-[38px]">
                    {block.text}
                  </h2>
                );
              case "quote":
                return (
                  <blockquote
                    key={index}
                    className="my-8 border-l-4 border-gold pl-6 font-serif text-[26px] font-medium italic leading-[34px] text-plum"
                  >
                    “{block.text}”
                  </blockquote>
                );
              case "list":
                return (
                  <ul key={index} className="mt-4 list-disc space-y-2 pl-6 text-[17px] leading-7 marker:text-charcoal">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              case "links":
                return (
                  <p key={index} className="mt-4 text-[17px] leading-[30px]">
                    {block.before}
                    <TransitionLink href={ROUTES.CONTACT} className={linkClass}>
                      get in touch
                    </TransitionLink>
                    {block.middle}
                    <TransitionLink href={`${ROUTES.CAREERS}#register-interest`} className={linkClass}>
                      register your interest in a role
                    </TransitionLink>
                    {block.after}
                  </p>
                );
              default:
                return (
                  <p key={index} className="mt-4 text-[17px] leading-[30px]">
                    {block.text}
                  </p>
                );
            }
          })}

          <div className="mt-12 flex flex-col gap-5 border-t border-lavender-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <TransitionLink href={ROUTES.NEWSLETTERS} className="text-[14px] font-bold text-royal underline underline-offset-2">
              ← Back to all newsletters
            </TransitionLink>
            <ShareButtons title={post.title} />
          </div>
        </div>
      </article>

      <section className="border-t border-lavender-border bg-white py-14 lg:py-[72px]">
        <div className="container-ch">
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-serif text-[34px] font-medium leading-[40px] lg:text-[38px]">More newsletters</h2>
            <TransitionLink href={ROUTES.NEWSLETTERS} className="hidden text-[14px] font-bold text-royal underline underline-offset-2 sm:inline">
              View all newsletters →
            </TransitionLink>
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {more.map((item) => (
              <li key={item.slug}>
                <NewsletterCard post={item} />
              </li>
            ))}
          </ul>
          <TransitionLink href={ROUTES.NEWSLETTERS} className="mt-8 inline-block text-[14px] font-bold text-royal underline underline-offset-2 sm:hidden">
            View all newsletters →
          </TransitionLink>
        </div>
      </section>
    </SectionErrorBoundary>
  );
};

export default NewsletterArticlePage;
