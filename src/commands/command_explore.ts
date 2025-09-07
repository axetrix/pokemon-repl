import type { State } from "../state";
import { PokemonEncounter } from "../pokeapi";

export async function commandExplore(state: State, ...args: string[]) {
  const [locationName] = args;

  if (!locationName) {
    console.log("Please provide a location name.");
    return;
  }

  console.log(`Exploring ${locationName}...`);

  const locationInfo = await state.api.fetchLocation(locationName);

  if (!locationInfo) {
    console.log(`Location not found: ${locationName}`);
    return;
  }

  if (locationInfo.pokemon_encounters.length === 0) {
    console.log(`No Pokemon found in ${locationName}`);
    return;
  }

  console.log(`Found Pokemon:`);

  for (const {
    pokemon,
  } of locationInfo.pokemon_encounters as PokemonEncounter[]) {
    console.log(` - ${pokemon.name}`);
  }
}
