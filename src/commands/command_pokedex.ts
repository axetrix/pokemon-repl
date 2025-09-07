import type { State } from "../state";

export async function commandPokedex(state: State) {
  const pokemons = state.pokemons;

  if (Object.keys(pokemons).length === 0) {
    console.log(`you have not caught any pokemon`);
    return;
  }

  console.log(`Your Pokedex:`);

  for (const [_, pokemonInfo] of Object.entries(pokemons)) {
    console.log(` - ${pokemonInfo.name}`);
  }
}
