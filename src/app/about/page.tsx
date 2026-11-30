import type { Metadata } from "next";
import { stegaClean } from "next-sanity";
import { JsonLd } from "@/components/JsonLd";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { buildPageGraph, toJsonLd } from "@/lib/schema";
import { buildMetadata } from "@/lib/site";
import { getAboutPage, getSiteChrome, toBusiness } from "@/sanity/lib/load";
import styles from "../content.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getAboutPage();
  return buildMetadata({
    title: stegaClean(content.seoTitle),
    description: stegaClean(content.seoDescription),
    path: "/about",
  });
}

export default async function AboutPage() {
  const [content, chrome] = await Promise.all([getAboutPage(), getSiteChrome()]);
  const jsonLd = toJsonLd(
    buildPageGraph({
      type: "AboutPage",
      path: "/about",
      name: `${stegaClean(content.seoTitle)} | ${stegaClean(chrome.name)}`,
      description: stegaClean(content.seoDescription),
      business: toBusiness(chrome),
      breadcrumbs: [
        { name: stegaClean(chrome.nav[0]?.label ?? "Home"), path: "/" },
        { name: stegaClean(content.seoTitle), path: "/about" },
      ],
    }),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <header className={styles.pageHero}>
        <div className="container">
          <h1>{content.heading}</h1>
          <p className="lead">{content.lead}</p>
        </div>
      </header>

      <section className="section" aria-labelledby="about-story-heading" style={{ paddingTop: 0 }}>
        <div className={`container ${styles.split}`}>
          <div className="prose-block">
            <h2 id="about-story-heading" className="display" style={{ fontSize: "clamp(1.7rem, 3vw, 2.2rem)", margin: "0 0 1rem" }}>
              {content.storyHeading}
            </h2>
            {content.storyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <PlaceholderImage
            id={8}
            src={content.storyImage.src}
            alt={content.storyImage.alt}
            objectPosition={content.storyImage.objectPosition}
            edit={content.storyImage.edit}
            width={900}
            height={720}
            priority
          />
        </div>
      </section>

      <section className="section" aria-labelledby="about-values-heading" style={{ paddingTop: 0 }}>
        <div className={`container ${styles.splitReverse}`}>
          <PlaceholderImage
            id={9}
            src={content.moreImage.src}
            alt={content.moreImage.alt}
            objectPosition={content.moreImage.objectPosition}
            edit={content.moreImage.edit}
            width={900}
            height={700}
          />
          <div className="prose-block">
            <h2 id="about-values-heading" className="display" style={{ fontSize: "clamp(1.7rem, 3vw, 2.2rem)", margin: "0 0 1rem" }}>
              {content.moreHeading}
            </h2>
            {content.moreParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
