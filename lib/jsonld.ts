export interface ArticleJsonLd {
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
  image?: string;
}

export function generateArticleJsonLd({
  headline,
  description,
  datePublished,
  dateModified,
  authorName,
  image,
}: ArticleJsonLd) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      '@type': 'Person',
      name: authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: 'MDX Math Blog',
      logo: {
        '@type': 'ImageObject',
        url: 'https://your-domain.com/logo.png', // Add your logo
      },
    },
    image: image || 'https://your-domain.com/og-image.png',
    mainEntityOfPage: {
      '@type': 'WebPage',
    },
  };
}
