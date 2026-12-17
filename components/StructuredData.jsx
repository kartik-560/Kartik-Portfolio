import { FAQ_DATA, PERSON_INFO, PROJECTS_DATA, SITE_URL } from '@/lib/portfolioData';

export default function StructuredData() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const profileId = `${SITE_URL}/#profile`;
  const projectsListId = `${SITE_URL}/#projects`;

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: PERSON_INFO.name,
        jobTitle: PERSON_INFO.jobTitle,
        url: SITE_URL,
        email: `mailto:${PERSON_INFO.email}`,
        telephone: PERSON_INFO.phone,
        knowsAbout: PERSON_INFO.skills,
        sameAs: [PERSON_INFO.github, PERSON_INFO.linkedin],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: SITE_URL,
        name: 'Kartik Kanzode — Full-Stack Web Developer Portfolio',
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': profileId,
        url: SITE_URL,
        name: 'Kartik Kanzode — Full-Stack Web Developer',
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
      },
      {
        '@type': 'ItemList',
        '@id': projectsListId,
        name: 'Featured Web Development Projects by Kartik Kanzode',
        itemListElement: PROJECTS_DATA.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'CreativeWork',
            name: project.title,
            description: project.description,
            genre: project.category,
            keywords: project.technologies.join(', '),
            url: project.demoUrl !== '#' ? project.demoUrl : `${SITE_URL}/#projects`,
            creator: { '@id': personId },
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: FAQ_DATA.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
