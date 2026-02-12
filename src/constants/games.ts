export const PROVIDERS = [
  { label: 'All providers', value: '' },
  { label: 'Microgaming', value: 'MicrogamingCasino' },
  { label: 'Play’n GO', value: 'PlaynGoCasino' },
  { label: 'Betradar', value: 'Betradar' },
  { label: 'Blueprint', value: 'Blueprint' },
] as const;

export type ProviderFilter = (typeof PROVIDERS)[number]['value'];