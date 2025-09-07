import type { State } from "../state";

export async function commandInspect(state: State, ...args: string[]) {
  const [pokemonName] = args;

  if (!pokemonName.trim()) {
    console.log("Please provide a pokemon name.");
    return;
  }

  const pokemonInfo = state.pokemons[pokemonName];

  if (!pokemonInfo) {
    console.log(`you have not caught that pokemon`);
    return;
  }

  console.log(`Name: ${pokemonInfo.name}`);
  console.log(`Height: ${pokemonInfo.height}`);
  console.log(`Weight: ${pokemonInfo.weight}`);
  console.log(`Stats:`);
  for (const [stat, value] of Object.entries(pokemonInfo.stats)) {
    console.log(`  -${value.stat.name}: ${value.base_stat + value.effort}`);
  }
  console.log(`Types:`);
  for (const { type } of pokemonInfo.types) {
    console.log(`  -${type.name}`);
  }
}
