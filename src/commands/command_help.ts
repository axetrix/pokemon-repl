import type { State } from "../state";

export async function commandHelp(state: State) {
  console.log();
  console.log(`Welcome to the Pokedex!`);
  console.log(`Usage:`);
  console.log();

  Object.entries(state.commands).forEach(([name, command]) => {
    console.log(`${name}: ${command.description}`);
  });

  console.log();
}
