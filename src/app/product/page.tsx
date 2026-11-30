import type { Metadata } from "next";
import { stegaClean } from "next-sanity";
import { AppLinks } from "@/components/AppLinks";
import { JsonLd } from "@/components/JsonLd";
import { MenuBoard } from "@/components/MenuBoard";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { buildPageGraph, toJsonLd } from "@/lib/schema";
import { buildMetadata } from "@/lib/site";
import { getMenuPage, getSiteChrome, toBusiness } from "@/sanity/lib/load";
import styles from "../content.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getMenuPage();
  return buildMetadata({
    title: stegaClean(content.seoTitle),
    description: stegaClean(content.seoDescription),
    path: "/product",
  });
}

export default async function ProductPage() {
  const [content, chrome] = await Promise.all([getMenuPage(), getSiteChrome()]);
  const jsonLd = toJsonLd(
    buildPageGraph({
      type: "CollectionPage",
      path: "/product",
      name: `${stegaClean(content.seoTitle)} | ${stegaClean(chrome.name)}`,
      description: stegaClean(content.seoDescription),
      business: toBusiness(chrome),
      breadcrumbs: [
        { name: stegaClean(chrome.nav[0]?.label ?? "Home"), path: "/" },
        { name: stegaClean(content.seoTitle), path: "/product" },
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
          <AppLinks
            heading={content.appHeading}
            appStoreUrl={chrome.appStoreUrl}
            playStoreUrl={chrome.playStoreUrl}
          />
          <MenuBoard src={content.menuImage.src} alt={content.menuImage.alt} edit={content.menuImage.edit} />
        </div>
      </header>

      <section className="section" aria-labelledby="product-overview-heading" style={{ paddingTop: 0 }}>
        <div className={`container ${styles.split}`}>
          <div className="prose-block">
            <h2 id="product-overview-heading" className="display" style={{ fontSize: "clamp(1.7rem, 3vw, 2.2rem)", margin: "0 0 1rem" }}>
              {content.storyHeading}
            </h2>
            {content.storyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <PlaceholderImage
            id={5}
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

      <section className="section" aria-labelledby="product-gallery-heading" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 id="product-gallery-heading" className="display" style={{ fontSize: "clamp(1.7rem, 3vw, 2.2rem)", margin: "0 0 1rem" }}>
            {content.galleryHeading}
          </h2>
          <div className={styles.gallery}>
            <PlaceholderImage
              id={7}
              src={content.galleryImage.src}
              alt={content.galleryImage.alt}
              objectPosition={content.galleryImage.objectPosition}
              edit={content.galleryImage.edit}
              width={800}
              height={560}
            />
            <div className="prose-block" style={{ alignSelf: "center" }}>
              <p>{content.galleryText}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
