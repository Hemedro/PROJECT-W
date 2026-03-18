const SITE_URL = "https://project-w.example";
const DEFAULT_IMAGE = "/og-project-w.jpg";

type MetadataInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
};

export function buildMetadata({
  title,
  description,
  path = "/",
  image = DEFAULT_IMAGE
}: MetadataInput) {
  const url = new URL(path, SITE_URL).toString();

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Project W",
      type: "website",
      images: [{ url: image, width: 1200, height: 630 }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image]
    }
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Project W",
    url: SITE_URL,
    description:
      "Premium web development agency for ambitious brands that need cinematic presentation and enterprise-grade execution."
  };
}
