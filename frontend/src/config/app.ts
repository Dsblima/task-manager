export interface AppConfig {
  readonly name: string;
  readonly description: string;
  readonly url: string;
  readonly accentColor: string;
  readonly logoText: string;
}

export const appConfig: AppConfig = {
  name: 'TaskFlow',
  description: 'Open source Jira alternative for focused teams.',
  url: 'https://taskflow.local',
  accentColor: '#5e6ad2',
  logoText: 'TaskFlow',
};

