import type { State } from "../state";

export async function commandCatch(state: State, ...args: string[]) {
  const [pokemonName] = args;

  if (!pokemonName.trim()) {
    console.log("Please provide a pokemon name.");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}....`);

  const pokemonInfo = await state.api.fetchPokemonInfo(pokemonName);

  if (!pokemonInfo) {
    console.log(`Pokemon not found: ${pokemonName}`);
    return;
  }

  const isCaught = Math.random() < 0.5;

  if (isCaught) {
    state.pokemons[pokemonInfo.name] = pokemonInfo;
    console.log(`${pokemonInfo.name} was caught!`);
  } else {
    console.log(`${pokemonInfo.name} escaped!`);
  }
}
