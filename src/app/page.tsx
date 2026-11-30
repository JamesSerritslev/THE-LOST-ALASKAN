import type { Metadata } from "next";
import { stegaClean } from "next-sanity";
import { AppLinks } from "@/components/AppLinks";
import { JsonLd } from "@/components/JsonLd";
import ParallaxHero from "@/components/ParallaxHero";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { buildPageGraph, toJsonLd } from "@/lib/schema";
import { buildMetadata, siteConfig } from "@/lib/site";
import { getHomePage, getSiteChrome, toBusiness } from "@/sanity/lib/load";
import styles from "./page.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getHomePage();
  return buildMetadata({
    title: stegaClean(content.seoTitle),
    description: stegaClean(content.seoDescription),
    path: "/",
    absoluteTitle: true,
  });
}

export default async function HomePage() {
  const [content, chrome] = await Promise.all([getHomePage(), getSiteChrome()]);
  const jsonLd = toJsonLd(
    buildPageGraph({
      type: "WebPage",
      path: "/",
      name: `${siteConfig.name} | Home`,
      description: stegaClean(content.seoDescription),
      business: toBusiness(chrome),
    }),
  );

  return (
    <main>
      <JsonLd data={jsonLd} />
      <ParallaxHero
        tagline={chrome.tagline}
        businessHours={chrome.businessHours}
        vibeHours={chrome.vibeHours}
        line1={content.heroLine1}
        line2={content.heroLine2}
        menuLabel={chrome.menuButtonLabel}
        orderLabel={chrome.orderLabel}
        orderUrl={chrome.orderUrl}
      />

      <section className="section" aria-label="App Links" style={{ paddingBottom: 0 }}>
        <div className="container">
          <AppLinks
            heading={content.appHeading}
            appStoreUrl={chrome.appStoreUrl}
            playStoreUrl={chrome.playStoreUrl}
          />
        </div>
      </section>

      <section className="section" aria-labelledby="home-intro-heading">
        <div className={`container ${styles.split}`}>
          <div className="prose-block">
            <h2 id="home-intro-heading" className="display" style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", margin: "0 0 1rem" }}>
              {content.storyHeading}
            </h2>
            {content.storyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <PlaceholderImage
            id={2}
            src={content.storyImage.src}
            alt={content.storyImage.alt}
            objectPosition={content.storyImage.objectPosition}
            edit={content.storyImage.edit}
            width={900}
            height={700}
          />
        </div>
      </section>

      <section className="section" aria-labelledby="home-features-heading" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 id="home-features-heading" className="display" style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", margin: "0 0 1.75rem" }}>
            {content.highlightsHeading}
          </h2>
          <div className={styles.grid3}>
            {content.highlights.map((card) => (
              <article key={card.image.src}>
                <PlaceholderImage
                  id={3}
                  src={card.image.src}
                  alt={card.image.alt}
                  objectPosition={card.image.objectPosition}
                  edit={card.image.edit}
                  width={640}
                  height={420}
                />
                <h3 className={styles.featureTitle}>{card.title}</h3>
                <div className="prose-block">
                  <p>{card.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="home-coffee-heading" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 id="home-coffee-heading" className="display" style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", margin: "0 0 1.75rem" }}>
            {content.coffeeHeading}
          </h2>
          <div className={styles.photoGrid}>
            {content.coffeePhotos.map((photo) => (
              <PlaceholderImage
                key={photo.src}
                id={20}
                src={photo.src}
                alt={photo.alt}
                objectPosition={photo.objectPosition}
                edit={photo.edit}
                width={640}
                height={420}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="home-trailer-heading" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 id="home-trailer-heading" className="display" style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", margin: "0 0 1.75rem" }}>
            {content.trailerHeading}
          </h2>
          <div className={styles.photoGrid}>
            {content.trailerPhotos.map((photo) => (
              <PlaceholderImage
                key={photo.src}
                id={30}
                src={photo.src}
                alt={photo.alt}
                objectPosition={photo.objectPosition}
                edit={photo.edit}
                width={640}
                height={420}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
