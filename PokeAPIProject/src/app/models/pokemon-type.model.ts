export interface PokemonType {
  id: number;
  name: string;
  url: string;
}

export interface TypeResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonType[];
}

export interface TypeDetails {
  id: number;
  name: string;
  pokemon: Array<{
    pokemon: {
      name: string;
      url: string;
    };
    slot: number;
  }>;
}

export interface PokemonSummary {
  name: string;
  url: string;
}

export interface PokemonDetails {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: Array<{
    type: {
      name: string;
      url: string;
    };
    slot: number;
  }>;
  sprites: {
    front_default: string | null;
  };
  stats: Array<{
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    };
  }>;
}
