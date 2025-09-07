import { createInterface } from "readline";
import { getCommands } from "./commands/index.js";
import { PokeAPI } from "./pokeapi.js";
import { Cache } from "./pokecache.js";
export function findCommand(name, state) {
    return state.commands[name];
}
export function initState(prompt) {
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
