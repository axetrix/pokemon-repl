import { Cache } from "./pokecache";
import type { PokemonInfo } from "./types/pokemon";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  #cache: Cache;

  constructor(cache: Cache) {
    this.#cache = cache;
  }

  closeCache() {
    this.#cache.stopReapLoop();
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;

    const cachedData = this.#cache.get<ShallowLocations>(url);

    if (cachedData) {
      console.log(`Cached locations data for ${url}`);
      return cachedData;
    }

    try {
      const result = await fetch(url);

      if (!result.ok) {
        throw new Error(`Failed to fetch locations: ${result.status}`);
      }

      const data = (await result.json()) as ShallowLocations;

      this.#cache.add(url, data);

      return data;
    } catch (error) {
      throw new Error(`Error fetching locations: ${(error as Error).message}`);
    }
  }

  async fetchLocation(locationName: string): Promise<LocationArea> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

    const cachedData = this.#cache.get<LocationArea>(url);

    if (cachedData) {
      console.log(`Cached location area data for ${url}`);
      return cachedData;
    }

    try {
      const result = await fetch(url);

      if (!result.ok) {
        throw new Error(`Failed to fetch location: ${result.status}`);
      }

      const data = (await result.json()) as LocationArea;

      this.#cache.add(url, data);

      return data;
    } catch (error) {
      throw new Error(
        `Error fetching location '${locationName}': ${(error as Error).message}`,
      );
    }
  }

  async fetchPokemonInfo(pokemon: string): Promise<PokemonInfo> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemon}`;

    const cachedData = this.#cache.get<PokemonInfo>(url);

    if (cachedData) {
      console.log(`Cached pokemon info data for ${url}`);
      return cachedData;
    }

    try {
      const result = await fetch(url);

      if (!result.ok) {
        throw new Error(`Failed to fetch pokemon info: ${result.status}`);
      }

      const data = (await result.json()) as PokemonInfo;

      this.#cache.add(url, data);

      return data;
    } catch (error) {
      throw new Error(
        `Error fetching pokemon info for '${pokemon}': ${(error as Error).message}`,
      );
    }
  }
}

export interface ShallowLocations {
  count: number;
  next?: string;
  previous?: string;
  results: ShallowLocationArea[];
}

type ShallowLocationArea = {
  name: string;
  url: string;
};

export interface LocationArea {
  id: number;
  name: string;
  game_index: number;
  encounter_method_rates: EncounterMethodRate[];
  location: Location;
  names: Name[];
  pokemon_encounters: PokemonEncounter[];
}

export interface EncounterMethodRate {
  encounter_method: EncounterMethod;
  version_details: VersionDetail[];
}

export interface EncounterMethod {
  name: string;
  url: string;
}

export interface VersionDetail {
  rate: number;
  version: Version;
}

export interface Version {
  name: string;
  url: string;
}

export interface Location {
  name: string;
  url: string;
}

export interface Name {
  name: string;
  language: Language;
}

export interface Language {
  name: string;
  url: string;
}

export interface PokemonEncounter {
  pokemon: Pokemon;
  version_details: VersionDetail2[];
}

export interface Pokemon {
  name: string;
  url: string;
}

export interface VersionDetail2 {
  version: Version2;
  max_chance: number;
  encounter_details: EncounterDetail[];
}

export interface Version2 {
  name: string;
  url: string;
}

export interface EncounterDetail {
  min_level: number;
  max_level: number;
  condition_values: any[];
  chance: number;
  method: Method;
}

export interface Method {
  name: string;
  url: string;
}
