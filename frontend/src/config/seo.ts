export interface SeoConfig {
  readonly title: string;
  readonly description: string;
  readonly canonical: string;
  readonly ogImage: string;
}

export const seoConfig: SeoConfig = {
  title: 'TaskFlow',
  description: 'A simple, customizable Jira alternative.',
  canonical: 'https://taskflow.local',
  ogImage: '/og-image.png',
};

