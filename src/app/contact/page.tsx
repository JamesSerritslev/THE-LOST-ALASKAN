import type { Metadata } from "next";
import { stegaClean } from "next-sanity";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { buildPageGraph, toJsonLd } from "@/lib/schema";
import { buildMetadata } from "@/lib/site";
import { getContactPage, getSiteChrome, toBusiness } from "@/sanity/lib/load";
import styles from "../content.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContactPage();
  return buildMetadata({
    title: stegaClean(content.seoTitle),
    description: stegaClean(content.seoDescription),
    path: "/contact",
  });
}

export default async function ContactPage() {
  const [content, chrome] = await Promise.all([getContactPage(), getSiteChrome()]);
  const { address, email, orderUrl, orderLabel, phone } = chrome;
  const jsonLd = toJsonLd(
    buildPageGraph({
      type: "ContactPage",
      path: "/contact",
      name: `${stegaClean(content.seoTitle)} | ${stegaClean(chrome.name)}`,
      description: stegaClean(content.seoDescription),
      business: toBusiness(chrome),
      breadcrumbs: [
        { name: stegaClean(chrome.nav[0]?.label ?? "Home"), path: "/" },
        { name: stegaClean(content.seoTitle), path: "/contact" },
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

      <section className="section" aria-labelledby="contact-intro-heading" style={{ paddingTop: 0 }}>
        <div className={`container ${styles.contactGrid}`}>
          <div>
            <h2 id="contact-intro-heading" className="display" style={{ fontSize: "clamp(1.7rem, 3vw, 2.2rem)", margin: "0 0 1rem" }}>
              {content.sectionHeading}
            </h2>
            <div className="prose-block">
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div style={{ marginTop: "1.75rem" }}>
              <ContactForm />
            </div>
          </div>

          <aside className={styles.aside}>
            <ul className={styles.asideList}>
              <li>
                <strong>Address:</strong> {address.street}, {address.city},{" "}
                {address.region} {address.postalCode}
              </li>
              <li>
                <strong>Phone:</strong>{" "}
                <a href={`tel:+1${stegaClean(phone).replace(/\D/g, "")}`}>{phone}</a>
              </li>
              <li>
                <strong>Email:</strong> <a href={`mailto:${stegaClean(email)}`}>{email}</a>
              </li>
              <li>
                <strong>Order:</strong> <a href={orderUrl}>{orderLabel}</a>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
