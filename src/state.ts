import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands/index.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";
import { Cache } from "./pokecache.js";
import { PokemonInfo } from "./types/pokemon.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  commands: Record<string, CLICommand>;
  interface: Interface;
  api: PokeAPI;
  pokemons: Record<string, PokemonInfo>;
  nextLocationsURL?: string;
  prevLocationsURL?: string;
};

export function findCommand(
  name: string,
  state: State,
): CLICommand | undefined {
  return state.commands[name];
}

export function initState(prompt: string): State {
  return {
    commands: getCommands(),
    api: new PokeAPI(new Cache(1000 * 60)),
    pokemons: {},
    interface: createInterface({
      input: process.stdin,
      output: process.stdout,
      prompt,
    }),
  };
}
