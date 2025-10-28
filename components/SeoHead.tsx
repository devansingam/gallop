import Head from "next/head";

interface SeoHeadProps {
  title?: string;
  description?: string;
  url?: string;
  image?: string;
}

export default function SeoHead({ title, description, url, image }: SeoHeadProps) {
  const metaTitle = title || "Gallop — Turn SOPs into Daily Action";
  const metaDesc =
    description ||
    "Gallop is a Malaysian workflow and compliance platform that keeps your team accountable, compliant, and on track every day.";
  const metaUrl = url || "https://www.gallop.my";
  const metaImage = image || "/illustrations/hero.svg";

  return (
    <Head>
      <title>{metaTitle}</title>
      <meta name="description" content={metaDesc} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:url" content={metaUrl} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={metaImage} />
      <link rel="canonical" href={metaUrl} />
      <link rel="icon" href="/logos/serai.svg" />
    </Head>
  );
}
