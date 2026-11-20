import { Helmet } from "react-helmet-async";
import { SITE } from "@/lib/site";

interface SeoProps {
  title: string;
  description: string;
  /** Chemin de la page, ex. "/services" */
  path: string;
  /** Données structurées supplémentaires (JSON-LD) */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noindex?: boolean;
}

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE.url}/#business`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/logo.png`,
  image: SITE.ogImage,
  description:
    "Agence web : création de sites, d'applications mobiles et solutions digitales sur mesure pour entrepreneurs et TPE.",
  email: SITE.email,
  telephone: "+33761930969",
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.streetAddress,
    postalCode: SITE.postalCode,
    addressLocality: SITE.city,
    addressRegion: SITE.region,
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE.geo.lat,
    longitude: SITE.geo.lng,
  },
  areaServed: [
    { "@type": "City", name: "Sartrouville" },
    { "@type": "AdministrativeArea", name: "Yvelines" },
    { "@type": "AdministrativeArea", name: "Île-de-France" },
    { "@type": "Country", name: "France" },
  ],
  sameAs: [SITE.googleBusiness],
};

const Seo = ({ title, description, path, jsonLd, noindex }: SeoProps) => {
  const url = `${SITE.url}${path === "/" ? "/" : path}`;
  const extra = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}

      <meta property="og:type" content="website" />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={SITE.ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={SITE.ogImage} />

      <script type="application/ld+json">
        {JSON.stringify(businessJsonLd)}
      </script>
      {extra.map((data, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(data)}
        </script>
      ))}
    </Helmet>
  );
};

export default Seo;
