import Link from "next/link";
import type { SiteChrome } from "@/sanity/lib/load";
import { SocialIcon } from "./SocialIcon";
import styles from "./Footer.module.css";

export function Footer({
  name,
  legalName,
  tagline,
  address,
  directionsLabel,
  followLabel,
  nav,
  social,
}: SiteChrome) {
  const year = new Date().getFullYear();
  const destination = `${address.street}, ${address.city}, ${address.region} ${address.postalCode}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(destination)}&z=16&output=embed`;

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <iframe
            className={styles.map}
            title={`Map to ${legalName} at ${address.street}, ${address.city}`}
            src={mapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <p className={styles.address}>
            {address.street}, {address.city}, {address.region} {address.postalCode}
          </p>
          <a className={`btn btn-primary ${styles.directions}`} href={directionsUrl} rel="noopener noreferrer">
            {directionsLabel}
          </a>
          <p className={styles.brand}>{name}</p>
          <p className={styles.tagline}>{tagline}</p>
          <p className={styles.follow}>{followLabel}</p>
          <nav className={styles.social} aria-label="Social media">
            {social.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-label={item.label}
                rel="noopener noreferrer"
              >
                <SocialIcon name={item.label} />
              </a>
            ))}
          </nav>
        </div>

        <nav className={styles.links} aria-label="Footer">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <p className={styles.copy}>
          © {year} {legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
