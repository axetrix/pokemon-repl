import type { State } from "../state";

export async function commandExit(state: State) {
  console.log(`Closing the Pokedex... Goodbye!`);
  state.interface.close();
  state.api.closeCache();
  process.exit(0);
}
