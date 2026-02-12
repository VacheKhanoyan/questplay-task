export interface GameImage {
  url: string;
  altText: string;
  height: number;
  width: number;
}

export interface GameContent {
  thumbnail?: GameImage;
  thumbnailSquare?: GameImage;
  thumbnailPortrait?: GameImage;
  thumbnailLandscape?: GameImage;
}

export interface JackpotValue {
  value: number;
  currencyCode: string;
  currencySymbol: string;
}

export interface Game {
  id: string;
  name: string;
  provider: string;
  primaryType: string;
  gameTypes: string[];
  collections: string[];
  slug: string;
  primaryVariantId: string;
  gameVariants: string[];
  shouldShowJackpot: boolean;
  isHot: boolean;
  isNew: boolean;
  isMiniGame: boolean;
  hasMobileVersion: boolean;
  isAvailableForFun: boolean;
  sortOrder: number;
  launchType: string;
  gameStudio: string;
  contentKey: string;
  content: GameContent;
  metaTags: string[];
  jackpotValue?: JackpotValue;
}

export interface PaginatedGamesResponse {
  games: Game[];
  total: number;
  page: number;
  limit: number;
}
export type SortBy = 'sortOrder' | 'name';
export type SortDir = 'asc' | 'desc';

export type GamesQuery = {
  search: string;
  provider: string;
  mobileOnly: boolean;
  sort: SortBy;
  dir: SortDir;
};

export type GamesPage = {
  games: Game[];
  nextCursor?: string | null;
};
